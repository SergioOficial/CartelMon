package de.limbusdev.guardianmonsters.fwmengine.world.ecs.components

import de.limbusdev.guardianmonsters.CoreSL
import de.limbusdev.guardianmonsters.enums.SkyDirection
import de.limbusdev.guardianmonsters.fwmengine.world.ecs.LimbusGameObject
import de.limbusdev.guardianmonsters.fwmengine.world.ecs.components.parsers.CutSceneComponentParser
import de.limbusdev.guardianmonsters.fwmengine.world.ecs.components.parsers.PathComponentParser
import de.limbusdev.utils.geometry.IntVec2
import ktx.collections.gdxArrayOf

/**
 * A CutSceneComponent runs a sequence of scripted actions after its trigger is entered.
 */
class CutSceneComponent(
    triggerID: Int = 0,
    val actors: List<CutSceneComponentParser.Person> = listOf(),
    val actions: List<CutSceneComponentParser.Action> = listOf()
) : IDBasedTriggerCallbackComponent(triggerID)
{
    companion object
    {
        const val className = "CutSceneComponent"
        val defaultJson = """
            enabled: true,
            triggerID: 0,
            people: [],
            actions: []
        """.trimIndent()
    }

    /** Called when a conversation scene starts. */
    val onConversationScene = mutableSetOf<((ConversationComponent) -> Unit)>()

    private val cutSceneElements = mutableListOf<Pair<LimbusGameObject, ICutSceneElement>>()
    private var elementIterator = cutSceneElements.iterator()

    override fun onTriggerEntered(enteringGameObject: LimbusGameObject?)
    {
        nextElement()
    }

    override fun initialize()
    {
        super.initialize()

        val people = mutableMapOf<String, LimbusGameObject>()
        for (actor in actors)
        {
            val person = LimbusGameObject("Person ${actor.ID}")
            people[actor.ID] = person
            person.add(PersonComponent(actor.male, actor.index, actor.ID, "SSTOP"))
            person.transform.onGrid = transform.onGrid + IntVec2(actor.offX, actor.offY)
        }

        for (action in actions)
        {
            people[action.person]?.let { person ->
                when (action.action)
                {
                    "say" -> cutSceneElements.add(Pair(person, ConversationScene(action.value)))
                    "walk" -> cutSceneElements.add(Pair(person, PathScene(PathComponentParser.parse(action.value))))
                    else -> Unit // Ignorar acciones desconocidas para mantener compatible el mapa.
                }
            }
        }

        people.values.forEach { CoreSL.world.add(it) }
        elementIterator = cutSceneElements.iterator()
    }

    fun nextElement()
    {
        if (!elementIterator.hasNext()) return
        val next = elementIterator.next()
        next.second.act(this, next.first)
    }

    private interface ICutSceneElement
    {
        fun act(scene: CutSceneComponent, gameObject: LimbusGameObject)
    }

    private class PathScene(val path: com.badlogic.gdx.utils.Array<SkyDirection>) : ICutSceneElement
    {
        override fun act(scene: CutSceneComponent, gameObject: LimbusGameObject)
        {
            val pathComponent = gameObject.getOrCreate<PathComponent>()
            pathComponent.path = path
            pathComponent.reset()
            pathComponent.repeat = false
            pathComponent.onPathComplete.add { scene.nextElement() }
        }
    }

    private class ConversationScene(val personID: String) : ICutSceneElement
    {
        override fun act(scene: CutSceneComponent, gameObject: LimbusGameObject)
        {
            val conversationComponent = gameObject.getOrCreate<ConversationComponent>()
            conversationComponent.name = "person_name_${personID}"
            conversationComponent.text = "person_${personID}"
            conversationComponent.onConversationFinished.add { scene.nextElement() }
            scene.onConversationScene.forEach { it.invoke(conversationComponent) }
        }
    }
}
