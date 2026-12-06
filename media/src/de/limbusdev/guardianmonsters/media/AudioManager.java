package de.limbusdev.guardianmonsters.media;

import com.badlogic.gdx.assets.loaders.resolvers.InternalFileHandleResolver;
import com.badlogic.gdx.audio.Music;
import com.badlogic.gdx.audio.Sound;
import com.badlogic.gdx.scenes.scene2d.Action;
import com.badlogic.gdx.scenes.scene2d.actions.Actions;

import net.dermetfan.gdx.assets.AnnotationAssetManager;

import de.limbusdev.guardianmonsters.assets.paths.AssetPath;

/** Audio playback manager for background music and sound effects. */
public class AudioManager implements IAudioManager
{
    private String currentlyPlayingBGMusic;
    private final AnnotationAssetManager assets;

    public AudioManager()
    {
        assets = new AnnotationAssetManager(new InternalFileHandleResolver());
        assets.load(AssetPath.Audio.SFX.class);
        assets.load(AssetPath.Audio.Music.class);
        assets.finishLoading();
    }

    @Override
    public void playSound(String path)
    {
        if (path == null || path.isEmpty()) return;
        Sound sfx = assets.get(path, Sound.class);
        if (sfx != null) sfx.play();
    }

    @Override
    public void playMusic(String path)
    {
        if (path == null || path.isEmpty()) return;
        if (path.equals(currentlyPlayingBGMusic)) {
            Music current = assets.get(path, Music.class);
            if (!current.isPlaying()) current.play();
            return;
        }
        if (currentlyPlayingBGMusic != null) {
            Music previous = assets.get(currentlyPlayingBGMusic, Music.class);
            if (previous != null) previous.stop();
        }
        Music music = assets.get(path, Music.class);
        music.setLooping(false);
        music.setVolume(0.75f);
        music.play();
        currentlyPlayingBGMusic = path;
    }

    @Override
    public void playLoopMusic(String path)
    {
        if (path == null || path.isEmpty()) return;
        Music music = assets.get(path, Music.class);
        music.setVolume(0.45f);
        music.setLooping(true);
        playMusic(path);
    }

    @Override
    public void stopMusic(String path)
    {
        if (path == null || path.isEmpty()) return;
        Music music = assets.get(path, Music.class);
        if (music != null) music.stop();
        if (path.equals(currentlyPlayingBGMusic)) currentlyPlayingBGMusic = null;
    }

    @Override
    public void stopMusic()
    {
        if (currentlyPlayingBGMusic != null) stopMusic(currentlyPlayingBGMusic);
    }

    @Override
    public void dispose() { assets.dispose(); }

    @Override
    public Action createMuteAction(String musicPath)
    {
        final Music mutable = assets.get(musicPath, Music.class);
        return Actions.sequence(
            Actions.delay(.005f),
            Actions.repeat(100, Actions.run(new Runnable() {
                private int vol = 100;
                @Override public void run() {
                    if (vol > 0) {
                        --vol;
                        mutable.setVolume(vol / 100f);
                    } else {
                        mutable.stop();
                        mutable.setVolume(1);
                        if (musicPath.equals(currentlyPlayingBGMusic)) currentlyPlayingBGMusic = null;
                    }
                }
            }))
        );
    }

    @Override
    public Action getFadeInMusicAction(String musicPath)
    {
        final Music music = assets.get(musicPath, Music.class);
        music.setLooping(true);
        return Actions.sequence(
            Actions.delay(.005f),
            Actions.repeat(100, Actions.run(new Runnable() {
                private int vol = 0;
                @Override public void run() {
                    if (!music.isPlaying()) music.play();
                    if (vol < 45) {
                        ++vol;
                        music.setVolume(vol / 100f);
                    } else music.setVolume(.45f);
                    currentlyPlayingBGMusic = musicPath;
                }
            }))
        );
    }

    @Override
    public Action createPlayMusicAction(String path)
    {
        return Actions.run(() -> playMusic(path));
    }

    @Override
    public Action createStopMusicAction(String path)
    {
        return Actions.run(() -> stopMusic(path));
    }

    @Override
    public Action createEndOfBattleMusicSequence()
    {
        return Actions.sequence(
            createMuteAction(AssetPath.Audio.Music.VICTORY_SONG),
            createPlayMusicAction(AssetPath.Audio.Music.VICTORY_FANFARE),
            Actions.delay(5f),
            createPlayMusicAction(AssetPath.Audio.Music.VICTORY_SONG)
        );
    }
}
