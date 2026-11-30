
export class MetricsPanel {

    constructor() {
        this.container = document.createElement("section");
        this.container.id = "metrics-panel";

        this.container.innerHTML = `
            <header class="metrics-header">
                <span class="metrics-indicator"></span>
                <span>FLOCK ANALYSIS</span>
                <span class="metrics-status">LIVE</span>
            </header>

            <div class="metrics-summary">
                <div class="metric">
                    <span class="metric-label">GROUPS</span>
                    <span class="metric-value" id="metric-groups">0</span>
                </div>

                <div class="metric">
                    <span class="metric-label">AGENTS</span>
                    <span class="metric-value" id="metric-agents">0</span>
                </div>
            </div>

            <div class="metrics-divider"></div>

            <div id="group-metrics">
                <div class="metrics-empty">Waiting for groups...</div>
            </div>
        `;

        document.body.appendChild(this.container);

        this.groupsElement = this.container.querySelector(
            "#group-metrics"
        );

        this.groupCountElement = this.container.querySelector(
            "#metric-groups"
        );

        this.agentCountElement = this.container.querySelector(
            "#metric-agents"
        );
    }

    format(value) {
        return Number(value).toFixed(2);
    }

    createGroupElement(group) {

        const element = document.createElement("article");
        element.className = "group-metric";

        const header = document.createElement("div");
        header.className = "group-metric-header";

        const title = document.createElement("span");
        title.className = "group-title";
        title.textContent = `GROUP ${group.id}`;

        const size = document.createElement("span");
        size.className = "group-size";
        size.textContent = `${group.size} AGENTS`;

        header.append(title, size);

        const metrics = document.createElement("div");
        metrics.className = "group-metric-values";

        const values = [
            ["SPEED", this.format(group.averageSpeed)],
            ["DISPERSION", this.format(group.dispersion)],
            ["POLARIZATION", this.format(group.polarization)]
        ];

        for (const [label, value] of values) {

            const item = document.createElement("div");
            item.className = "group-metric-item";

            const labelElement = document.createElement("span");
            labelElement.className = "group-metric-label";
            labelElement.textContent = label;

            const valueElement = document.createElement("span");
            valueElement.className = "group-metric-value";
            valueElement.textContent = value;

            item.append(labelElement, valueElement);
            metrics.appendChild(item);
        }

        element.append(header, metrics);

        return element;
    }

    update(metrics) {

        this.groupCountElement.textContent = metrics.groupCount;
        this.agentCountElement.textContent = metrics.totalAgents;

        this.groupsElement.replaceChildren();

        if (metrics.groups.length === 0) {

            const empty = document.createElement("div");
            empty.className = "metrics-empty";
            empty.textContent = "No groups detected";

            this.groupsElement.appendChild(empty);
            return;
        }

        for (const group of metrics.groups) {
            this.groupsElement.appendChild(
                this.createGroupElement(group)
            );
        }
    }
}
