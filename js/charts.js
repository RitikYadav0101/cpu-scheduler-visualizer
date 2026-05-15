let chartInstance;

function createChart(result) {

    let ctx =

        document.getElementById(
            "performanceChart"
        );

    if (chartInstance) {

        chartInstance.destroy();
    }

    chartInstance = new Chart(ctx, {

        type: "bar",

        data: {

            labels: [

                "Avg Waiting",

                "Avg Turnaround",

                "CPU Utilization"

            ],

            datasets: [{

                label:
                    "Scheduling Metrics",

                data: [

                    Number(
                        result.avgWaiting
                    ),

                    Number(
                        result.avgTurnaround
                    ),

                    Number(
                        result.cpuUtilization
                    )
                ],

                borderWidth: 1
            }]
        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    labels: {

                        color: "white"
                    }
                }
            },

            scales: {

                y: {

                    ticks: {

                        color: "white"
                    },

                    grid: {

                        color: "#ffffff22"
                    }
                },

                x: {

                    ticks: {

                        color: "white"
                    },

                    grid: {

                        color: "#ffffff11"
                    }
                }
            }
        }
    });
}