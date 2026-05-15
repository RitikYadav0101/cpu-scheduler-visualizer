function renderTable(processes) {

    let table =

        document.getElementById(
            "processTable"
        );

    table.innerHTML = "";

    processes.forEach((p) => {

        table.innerHTML += `

        <tr>

            <td>P${p.pid}</td>

            <td>${p.burst}</td>

            <td>${p.arrival}</td>

            <td>${p.priority}</td>

        </tr>

        `;
    });
}

function renderGantt(timeline) {

    let gantt =

        document.getElementById(
            "ganttChart"
        );

    gantt.innerHTML = "";

    timeline.forEach((block) => {

        gantt.innerHTML += `

        <div class="gantt-block">

            <div class="gantt-title">

                P${block.pid}

            </div>

            <div class="gantt-time">

                ${block.start}
                -
                ${block.end}

            </div>

        </div>

        `;
    });
}

function renderMetrics(result) {

    document.getElementById(
        "avgWait"
    ).innerText =

        result.avgWaiting + " ms";

    document.getElementById(
        "avgTat"
    ).innerText =

        result.avgTurnaround + " ms";

    document.getElementById(
        "cpuUtil"
    ).innerText =

        result.cpuUtilization + "%";
}

function renderLiveCPU(timeline) {

    let live =

        document.getElementById(
            "liveProcess"
        );

    if (timeline.length === 0) {

        live.innerText =
            "Waiting...";

        return;
    }

    let index = 0;

    live.innerText =

        `Executing P${timeline[0].pid}`;

    let interval = setInterval(() => {

        index++;

        if (index >= timeline.length) {

            clearInterval(interval);

            live.innerText =
                "Execution Completed";

            return;
        }

        live.innerText =

            `Executing P${timeline[index].pid}`;

    }, 1000);
}