package de.limbusdev.guardianmonsters.fwmengine.world.ecs.components.parsers

import com.badlogic.gdx.maps.MapObject
import com.badlogic.gdx.utils.Json
import de.limbusdev.guardianmonsters.fwmengine.world.ecs.components.CutSceneComponent
import de.limbusdev.guardianmonsters.fwmengine.world.ui.get

object CutSceneComponentParser : IComponentParser<CutSceneComponent>
{
    private data class Data(
        var triggerID: Int = 0,
        var people: ArrayList<String> = ArrayList(),
        var actions: ArrayList<String> = ArrayList(),
        var scenes: ArrayList<String> = ArrayList()
    )

    data class Action(var person: String, var action: String, var value: String)
    data class Person(var ID: String, var male: Boolean, var index: Int, var offX: Int, var offY: Int)

    override fun createComponent() = CutSceneComponent()

    override fun parseComponent(json: Json, mapObject: MapObject): CutSceneComponent?
    {
        if (!mapObject.properties.containsKey(CutSceneComponent.className)) return null

        val componentJson = mapObject.properties[CutSceneComponent.className, CutSceneComponent.defaultJson]
        val data = json.fromJson(Data::class.java, "{$componentJson}")

        val people = mutableListOf<Person>()
        for (person in data.people)
        {
            val details = person.trim().replace("\\s".toRegex(), "").split(",")
            if (details.size != 5) continue

            val index = details[2].toIntOrNull() ?: continue
            val offX = details[3].toIntOrNull() ?: continue
            val offY = details[4].toIntOrNull() ?: continue
            people.add(Person(details[0], details[1].equals("true", ignoreCase = true), index, offX, offY))
        }

        // Current maps use "actions"; support "scenes" as well for older/default data.
        val sceneDefinitions = if (data.actions.isNotEmpty()) data.actions else data.scenes
        val actions = mutableListOf<Action>()
        for (scene in sceneDefinitions)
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
