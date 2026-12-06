package de.limbusdev.guardianmonsters.fwmengine.world.ecs.components.parsers

import com.badlogic.gdx.maps.MapObject
import com.badlogic.gdx.utils.Json
import de.limbusdev.guardianmonsters.fwmengine.world.ecs.components.CutSceneComponent
import de.limbusdev.guardianmonsters.fwmengine.world.ui.get

object CutSceneComponentParser : IComponentParser<CutSceneComponent>
{
    // The Tiled component JSON uses the property name "scenes".
    private data class Data(
        var triggerID: Int = 0,
        var people: ArrayList<String> = ArrayList(),
        var scenes: ArrayList<String> = ArrayList()
    )

    data class Action(var person: String, var action: String, var value: String)
    data class Person(var ID: String, var male: Boolean, var index: Int, var offX: Int, var offY: Int)

    override fun createComponent() = CutSceneComponent()

    override fun parseComponent(json: Json, mapObject: MapObject): CutSceneComponent?
    {
        if (!mapObject.properties.containsKey(CutSceneComponent.className)) return null

        val jsonStringWithoutBrackets =
            mapObject.properties[CutSceneComponent.className, CutSceneComponent.defaultJson]
        val data = json.fromJson(Data::class.java, "{$jsonStringWithoutBrackets}")

        val people = mutableListOf<Person>()
        for (person in data.people)
        {
            val details = person.trim()
                .replace("\\s".toRegex(), "")
                .split(",")
            if (details.size != 5) continue

            val male = details[1].toBooleanStrictOrNull() ?: continue
            val index = details[2].toIntOrNull() ?: continue
            val offX = details[3].toIntOrNull() ?: continue
            val offY = details[4].toIntOrNull() ?: continue
            people.add(Person(details[0], male, index, offX, offY))
        }

        val actions = mutableListOf<Action>()
        for (scene in data.scenes)
        {
            val person = scene.substringBefore(",").trim()
            val actionPart = scene.substringAfter(",", "").trim()
            val action = actionPart.substringBefore("(").trim()
            val value = actionPart.substringAfter("(", "").substringBefore(")").trim()
            if (person.isNotEmpty() && action.isNotEmpty())
            {
                actions.add(Action(person, action, value))
            }
        }

        return CutSceneComponent(data.triggerID, people, actions)
    }
}
