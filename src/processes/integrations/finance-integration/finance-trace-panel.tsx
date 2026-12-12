import { useCallback } from "react";
import { createPortal } from "react-dom";
import {
    FinanceInfraCanvasEdgeLayer,
    FinanceInfraCanvasSection,
    FinanceInfraCanvasShell
} from "@entities/integrations/finance-infra";
import { Disclosure } from "@shared/ui-toolkit";
import { useTraceDrawer } from "@features/integrations/finance-trace-drawer";
import { RenderTopologyFx } from "@features/integrations/finance-topology";
import { useFinanceProjectTopology } from "@features/integrations/finance-tracing";

import {
    CoreLane,
    DataChannelNode,
    EdgeLane,
    FlowEdge,
    TraceDeliveryNote,
    TraceDrawerBar,
    TraceMapError,
    TraceMapLoading,
    TraceSelectorBar,
    TraceStatusLine,
    WebClientTopologyNode,
} from "@widgets/integrations/finance-infra-visualization";
import { FinanceInfraCanvasProvider } from "@widgets/integrations/finance-canvas-provider";

import type { FC } from "react";


interface FinanceTracePanelProps {
    drawerSlot: HTMLElement | null;
}

const FinanceTracePanel: FC<FinanceTracePanelProps> = ({ drawerSlot }) => {
    const { isPending, isError, error, data: topology } = useFinanceProjectTopology({ includeTelemetry: false });
    const { triggerRef, isDrawerHidden, revealPanel } = useTraceDrawer();

    const renderMapError = useCallback((message: string) => {
        return <TraceMapError message={message} />;
    }, []);

    return (
        <RenderTopologyFx
            isError={isError}
            isPending={isPending}
            error={error}
            topology={topology}
            pendingFallback={<TraceMapLoading />}
            renderError={renderMapError}
        >
            {(protectedTopology) => (
                <FinanceInfraCanvasProvider topology={protectedTopology}>
                    <Disclosure>
                        <Disclosure.Header>
                            <Disclosure.Trigger ref={triggerRef} className="min-h-11 px-3 py-2">
                                <TraceStatusLine />
                            </Disclosure.Trigger>
                            <TraceDeliveryNote />
                        </Disclosure.Header>
                        <Disclosure.Content>
                            <TraceSelectorBar />
                            <FinanceInfraCanvasShell>
                                <FinanceInfraCanvasEdgeLayer>
                                    {(connection) => (
                                        <FlowEdge key={connection.key} connection={connection} />
                                    )}
                                </FinanceInfraCanvasEdgeLayer>
                                <FinanceInfraCanvasShell.Column>
                                    <FinanceInfraCanvasSection section="client">
                                        <FinanceInfraCanvasSection.Title>
                                            Client
                                        </FinanceInfraCanvasSection.Title>
                                        <FinanceInfraCanvasSection.ClientNodes>
                                            {(node) => (
                                                <WebClientTopologyNode key={node.id} node={node} />
                                            )}
                                        </FinanceInfraCanvasSection.ClientNodes>
                                    </FinanceInfraCanvasSection>
                                </FinanceInfraCanvasShell.Column>
                                <FinanceInfraCanvasShell.Column divided>
                                    <FinanceInfraCanvasSection section="core">
                                        <FinanceInfraCanvasSection.Title>
                                            Services & storage
                                        </FinanceInfraCanvasSection.Title>
                                        <FinanceInfraCanvasSection.CoreRow>
                                            <FinanceInfraCanvasSection.EdgeLane>
                                                {(lane) => (
                                                    <EdgeLane lane={lane} />
                                                )}
                                            </FinanceInfraCanvasSection.EdgeLane>
                                            <FinanceInfraCanvasSection.CoreLanes>
                                                {(lane) => (
                                                    <CoreLane key={lane.id} lane={lane} />
                                                )}
                                            </FinanceInfraCanvasSection.CoreLanes>
                                        </FinanceInfraCanvasSection.CoreRow>
                                    </FinanceInfraCanvasSection>
                                </FinanceInfraCanvasShell.Column>
                                <FinanceInfraCanvasShell.Column divided>
                                    <FinanceInfraCanvasSection section="streaming">
                                        <FinanceInfraCanvasSection.Title>
                                            Kafka
                                        </FinanceInfraCanvasSection.Title>
                                        <FinanceInfraCanvasSection.StreamingChannels>
                                            {(channel) => (
                                                <DataChannelNode key={channel.id} channel={channel} />
                                            )}
                                        </FinanceInfraCanvasSection.StreamingChannels>
                                    </FinanceInfraCanvasSection>
                                </FinanceInfraCanvasShell.Column>
                            </FinanceInfraCanvasShell>
                        </Disclosure.Content>
                    </Disclosure>
                    {drawerSlot && createPortal(
                        <TraceDrawerBar isHidden={isDrawerHidden} onReveal={revealPanel} />,
                        drawerSlot
                    )}
                </FinanceInfraCanvasProvider>
            )}
        </RenderTopologyFx>
    );
};


export { FinanceTracePanel };
export type { FinanceTracePanelProps };
