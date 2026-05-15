function fcfs(processes) {

    let sorted = [...processes];

    sorted.sort((a, b) => {

        return a.arrival - b.arrival;
    });

    let currentTime = 0;

    let totalWaiting = 0;

    let totalTurnaround = 0;

    let timeline = [];

    sorted.forEach((process) => {

        if (currentTime < process.arrival) {

            currentTime = process.arrival;
        }

        let startTime = currentTime;

        let completionTime =
            startTime + process.burst;

        let turnaroundTime =
            completionTime - process.arrival;

        let waitingTime =
            turnaroundTime - process.burst;

        process.start = startTime;

        process.completion =
            completionTime;

        process.turnaround =
            turnaroundTime;

        process.waiting =
            waitingTime;

        totalWaiting += waitingTime;

        totalTurnaround += turnaroundTime;

        timeline.push({

            pid: process.pid,

            start: startTime,

            end: completionTime
        });

        currentTime = completionTime;
    });

    let totalBurst = 0;

    sorted.forEach((p) => {

        totalBurst += p.burst;
    });

    let cpuUtilization = (

        (totalBurst / currentTime) * 100

    ).toFixed(2);

    return {

        processes: sorted,

        timeline: timeline,

        avgWaiting: (

            totalWaiting / sorted.length

        ).toFixed(2),

        avgTurnaround: (

            totalTurnaround / sorted.length

        ).toFixed(2),

        cpuUtilization: cpuUtilization
    };
}

function sjf(processes) {

    let sorted = [...processes];

    sorted.sort((a, b) => {

        return a.burst - b.burst;
    });

    return fcfs(sorted);
}

function priorityScheduling(processes) {

    let sorted = [...processes];

    sorted.sort((a, b) => {

        return a.priority - b.priority;
    });

    return fcfs(sorted);
}

function roundRobin(processes, tq) {

    let queue = [];

    let timeline = [];

    let currentTime = 0;

    let totalBurst = 0;

    processes.forEach((p) => {

        totalBurst += p.burst;

        queue.push({

            ...p,

            remaining: p.burst
        });
    });

    while (

        queue.some(p => p.remaining > 0)

    ) {

        queue.forEach((p) => {

            if (p.remaining > 0) {

                let execute = Math.min(

                    tq,
                    p.remaining
                );

                timeline.push({

                    pid: p.pid,

                    start: currentTime,

                    end: currentTime + execute
                });

                currentTime += execute;

                p.remaining -= execute;
            }
        });
    }

    let cpuUtilization = (

        (totalBurst / currentTime) * 100

    ).toFixed(2);

    return {

        processes: queue,

        timeline: timeline,

        avgWaiting: "0",

        avgTurnaround: "0",

        cpuUtilization: cpuUtilization
    };
}