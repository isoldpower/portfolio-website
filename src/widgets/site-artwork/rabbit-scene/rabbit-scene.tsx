import { Suspense, useRef } from "react";
import { useTranslation } from "react-i18next";

import {
    AsciiCanvas,
    AsciiRabbitFallback,
    AsciiRabbitFrame,
    RabbitMesh,
    RabbitRenderStage
} from "@entities/site-artwork/ascii-rabbit";
import { useAsciiAppear } from "@features/site-artwork/ascii-appear";
import { useCursorField } from "@features/site-artwork/ascii-cursor-field";
import { AsciiRasterizer } from "@features/site-artwork/ascii-rasterizer";
import { IntroHandoff, useIntroSnapshot, useRabbitReporter } from "@features/site-artwork/intro-loader";
import { EarSway, useEarSwayMaterial } from "@features/site-artwork/rabbit-ear-sway";
import { RabbitModel } from "@features/site-artwork/rabbit-model";
import { useWebglStage } from "@features/site-artwork/webgl-support";
import { AnimationComposer, RenderBoundary } from "@shared/lib/components";
import { useChainedArranger } from "@shared/lib/hooks";

import { CELL_SIZE, EAR_SWAY_DEGREES, GLYPHS } from "./config.ts";


function RabbitScene() {
    const { t } = useTranslation();
    const asciiCanvas = useRef<HTMLCanvasElement>(null);
    const material = useEarSwayMaterial();
    const reporter = useRabbitReporter();
    const webglStage = useWebglStage({ onFailure: reporter.markFailed });
    const { phase: introPhase } = useIntroSnapshot();
    const asciiAppear = useAsciiAppear({
        canvas: asciiCanvas,
        cell: CELL_SIZE,
        glyphs: GLYPHS,
        isIntroDone: introPhase === "done",
        onDraw: reporter.markReady,
    });
    const cursorField = useCursorField({ canvas: asciiCanvas });
    const arrange = useChainedArranger(asciiAppear.arrange, cursorField);

    return (
        <AnimationComposer>
            <IntroHandoff />
            <AsciiRabbitFrame aria-label={t("hero.rabbit_label")}>
                {webglStage.isRenderable ? (
                    <RenderBoundary fallback={<AsciiRabbitFallback />} onError={webglStage.markFailed}>
                        <AsciiCanvas ref={asciiCanvas} />
                        <RabbitRenderStage onCreated={webglStage.handleCreated}>
                            <Suspense fallback={null}>
                                <RabbitModel material={material} onProgress={reporter.reportProgress}>
                                    {(model) => (
                                        <RabbitMesh model={model} />
                                    )}
                                </RabbitModel>
                            </Suspense>
                            <EarSway
                                material={material}
                                amountDegrees={EAR_SWAY_DEGREES}
                            />
                            <AsciiRasterizer
                                canvas={asciiCanvas}
                                cell={CELL_SIZE}
                                glyphs={GLYPHS}
                                onDraw={asciiAppear.handleDraw}
                                arrange={arrange}
                            />
                        </RabbitRenderStage>
                    </RenderBoundary>
                ) : (
                    <AsciiRabbitFallback />
                )}
            </AsciiRabbitFrame>
        </AnimationComposer>
    );
}

export { RabbitScene };
