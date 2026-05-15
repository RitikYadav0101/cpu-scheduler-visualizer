let processes = [];

function addProcess() {

    let pid =

        document.getElementById(
            "pid"
        ).value;

    let burst =

        document.getElementById(
            "burst"
        ).value;

    let arrival =

        document.getElementById(
            "arrival"
        ).value;

    let priority =

        document.getElementById(
            "priority"
        ).value;

    if (

        pid === "" ||

        burst === "" ||

        arrival === "" ||

        priority === ""

    ) {

        alert(
            "Please fill all fields"
        );

        return;
    }

    let process = {

        pid: Number(pid),

        burst: Number(burst),

        arrival: Number(arrival),

        priority: Number(priority)
    };

    processes.push(process);

    renderTable(processes);

    document.getElementById(
        "pid"
    ).value = "";

    document.getElementById(
        "burst"
    ).value = "";

    document.getElementById(
        "arrival"
    ).value = "";

    document.getElementById(
        "priority"
    ).value = "";

    document.getElementById(
        "pid"
    ).focus();
}

function clearProcesses() {

    processes = [];

    renderTable(processes);

    document.getElementById(
        "ganttChart"
    ).innerHTML = "";

    document.getElementById(
        "avgWait"
    ).innerText = "0 ms";

    document.getElementById(
        "avgTat"
    ).innerText = "0 ms";

    document.getElementById(
        "cpuUtil"
    ).innerText = "0%";

    document.getElementById(
        "liveProcess"
    ).innerText =

        "Waiting...";

    if (chartInstance) {

        chartInstance.destroy();
    }
}

function startSimulation() {

    if (processes.length === 0) {

        alert(
            "Add processes first"
        );

        return;
    }

    let algo =

        document.getElementById(
            "algo"
        ).value;

    let result;

    if (algo === "FCFS") {

        result = fcfs(processes);
    }

    else if (algo === "SJF") {

        result = sjf(processes);
    }

    else if (

        algo ===
        "Priority Scheduling"

    ) {

        result =

            priorityScheduling(
                processes
            );
    }

    else if (

        algo ===
        "Round Robin"

    ) {

        let tq = Number(

            document.getElementById(
                "time_quanta"
            ).value
        );

        if (!tq || tq <= 0) {

            alert(
                "Enter valid Time Quantum"
            );

            return;
        }

        result =

            roundRobin(
                processes,
                tq
            );
    }

    renderGantt(
        result.timeline
    );

    renderMetrics(
        result
    );

    renderLiveCPU(
        result.timeline
    );

    createChart(
        result
    );
}