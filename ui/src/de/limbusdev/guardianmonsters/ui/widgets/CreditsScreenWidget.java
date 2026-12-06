package de.limbusdev.guardianmonsters.ui.widgets;

import com.badlogic.gdx.graphics.g2d.TextureAtlas;
import com.badlogic.gdx.scenes.scene2d.actions.Actions;
import com.badlogic.gdx.scenes.scene2d.ui.Image;
import com.badlogic.gdx.scenes.scene2d.ui.Label;
import com.badlogic.gdx.scenes.scene2d.ui.Skin;
import com.badlogic.gdx.scenes.scene2d.ui.VerticalGroup;
import com.badlogic.gdx.scenes.scene2d.ui.WidgetGroup;
import com.badlogic.gdx.utils.Align;

import de.limbusdev.guardianmonsters.assets.paths.AssetPath;
import de.limbusdev.guardianmonsters.services.Services;
import de.limbusdev.guardianmonsters.ui.Constant;

/** CreditsScreenWidget */
public class CreditsScreenWidget extends WidgetGroup {

    private final VerticalGroup credits;

    public CreditsScreenWidget(Skin skin) {
        super();
        setSize(Constant.WIDTH, Constant.HEIGHT);

        Image bgImg = new Image(skin.getDrawable("black"));
        bgImg.setColor(0, 0, 0, .75f);
        bgImg.setSize(Constant.WIDTH, Constant.HEIGHT);
        bgImg.setPosition(0, 0, Align.bottomLeft);
        addActor(bgImg);

        credits = new VerticalGroup();
        credits.space(32);
        TextureAtlas logos = Services.Media().getTextureAtlas(AssetPath.Spritesheet.LOGOS);

        Image originalLogo = new Image(logos.findRegion("limbusdev3dbit"));
        originalLogo.setAlign(Align.top);
        credits.addActorAt(0, originalLogo);

        // SVG source banner is stored at Assets/Images/Logos/source/sergio-dev-banner.svg.
        // LibGDX Texture does not load SVG directly, so keep the in-game credit vector-safe.
        Label sergioBanner = new Label("◆ SERGIO DEV ◆", skin, "default-white");
        sergioBanner.setAlignment(Align.center);
        credits.addActorAt(1, sergioBanner);

        String creditText = "Sergio Dev\n\nMarca y aportes para esta edición de CartelMon\n\nDesarrollado originalmente por\nGeorg Eckert (limbusdev 2017)";
        Label creditLabel = new Label(creditText, skin, "default-white");
        creditLabel.setAlignment(Align.top, Align.center);
        credits.addActorAt(2, creditLabel);

        creditText =
            "Arte\n\n" +
            "Monstruos: Moritz, Maria-Christin y Georg Eckert\n\n\n" +
            "Plantillas de personajes: PlayerRed-1";
        creditLabel = new Label(creditText, skin, "default-white");
        creditLabel.setAlignment(Align.top, Align.center);
        credits.addActorAt(3, creditLabel);

        creditText =
            "Música\n\n" +
            "Música de Matthew Pablo\n" +
            "http://www.matthewpablo.com\n\n" +
            "The Last Encounter (tema de combate)\n" +
            "Liveley Meadow (fanfarrias y canción de victoria)" +
            "\n\n\n\n" +
            "Música de otros artistas\n\n" +
            "City Loop de Homingstar (CC-BY-SA-3.0)\n\n" +
            "CalmBGM de syncopika (CC-BY-3.0)\n\n" +
            "XXXXXX, escrito y producido\npor Ove Melaa (Omsofware@hotmail.com)";
        creditLabel = new Label(creditText, skin, "default-white");
        creditLabel.setAlignment(Align.top, Align.center);
        credits.addActorAt(4, creditLabel);

        creditText = "Con tecnología de";
        creditLabel = new Label(creditText, skin, "default-white");
        creditLabel.setAlignment(Align.top, Align.center);
        credits.addActorAt(5, creditLabel);

        Image libgdxLogo = new Image(logos.findRegion("libgdx_pixel"));
        libgdxLogo.setAlign(Align.top);
        credits.addActorAt(6, libgdxLogo);

        credits.setPosition(Constant.WIDTH / 2, 0, Align.top);
        credits.validate();
        addActor(credits);
    }

    public void start(float time) {
        credits.addAction(Actions.sequence(
            Actions.moveBy(0, credits.getPrefHeight() + Constant.HEIGHT, time),
            Actions.run(() -> {
                remove();
                credits.setPosition(Constant.WIDTH / 2, 0, Align.top);
            })
        ));
    }
}