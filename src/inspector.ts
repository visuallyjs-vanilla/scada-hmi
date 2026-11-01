import { VanillaInspector, isNode, isEdge, generateInspectorTemplate } from '@visuallyjs/browser-ui';
export function attachInspector(diagram: any, container: HTMLElement, edgeMappings: any[] = [], extra?: (obj: any) => string) {
    const inspector = new VanillaInspector({ ui: diagram.$ui, container, cacheTemplates: false, showCloseButton: true, emptyTemplate: '<p>Select an item to edit its properties.</p>', templateResolver: obj => {
            if (extra) {
                const result = extra(obj);
                if (result !== undefined)
                    return result;
            }
            if (isNode(obj)) {
                const shape = diagram.$shapeLibrary.getShapeDefinition(obj.type, obj.data.category);
                const properties = shape?.properties ?? [];
                return '<div class="vjs-inspector-pane"><div class="vjs-inspector-header"><h3>Properties</h3></div><div class="vjs-inspector-properties"><label>Label<input type="text" vjs-att="label"/></label>' + generateInspectorTemplate(properties, '') + '</div></div>';
            }
            if (isEdge(obj))
                return '<label>Label<input type="text" vjs-att="label"/></label>' + edgeMappings.map(m => '<label>' + (m.label || m.property) + '<vjs-edge-type vjs-att="' + m.property + '"/></label>').join('');
            return '';
        } });
    inspector.reset(false);
    return inspector;
}
