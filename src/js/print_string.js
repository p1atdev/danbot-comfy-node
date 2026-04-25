// originally written by pythongosssss:
// https://github.com/pythongosssss/ComfyUI-Custom-Scripts/blob/626e001a20c4a6ad8f987153538d7ff750cb2850/web/js/showText.js

import { app } from "../../../scripts/app.js";
import { ComfyWidgets } from "../../../scripts/widgets.js";

// Displays input text on a node
app.registerExtension({
    name: "danbot-comfy-node.PrintString",
    async beforeRegisterNodeDef(nodeType, nodeData, app) {
        if (nodeData.name === "DanbotUtilsPrintString") {
            function populate(text) {
                if (this.widgets) {
                    // 既存の表示ウィジェットをすべて削除
                    // widgets[0] が undefined になるケースを避けるため全クリア
                    const keepCount = this.widgets.length > 0 && this.widgets[0] != null ? 1 : 0;
                    for (let i = keepCount; i < this.widgets.length; i++) {
                        this.widgets[i]?.onRemove?.();
                    }
                    this.widgets.length = keepCount;
                }

                const v = [...text];
                if (!v[0]) {
                    v.shift();
                }
                for (const list of v) {
                    const w = ComfyWidgets["STRING"](this, "text2", ["STRING", { multiline: true }], app).widget;
                    w.inputEl.readOnly = true;
                    w.inputEl.style.opacity = 0.6;
                    w.value = list;
                }

                requestAnimationFrame(() => {
                    const sz = this.computeSize();
                    if (sz[0] < this.size[0]) {
                        sz[0] = this.size[0];
                    }
                    if (sz[1] < this.size[1]) {
                        sz[1] = this.size[1];
                    }
                    this.onResize?.(sz);
                    app.graph.setDirtyCanvas(true, false);
                });
            }

            // When the node is executed we will be sent the input text, display this in the widget
            const onExecuted = nodeType.prototype.onExecuted;
            nodeType.prototype.onExecuted = function (message) {
                onExecuted?.apply(this, arguments);
                populate.call(this, message.text);
            };

            const onConfigure = nodeType.prototype.onConfigure;
            nodeType.prototype.onConfigure = function () {
                onConfigure?.apply(this, arguments);
                if (this.widgets_values?.length) {
                    populate.call(this, this.widgets_values.slice(+this.widgets_values.length > 1));
                }
            };
        }
    },
});