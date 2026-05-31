const canvas = document.getElementById("heartCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let points = [];
let revealed = false;
let startTime = 0;

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    createHeart();
}

window.addEventListener("resize", resize);

function createHeart() {

    points = [];

    const size =
        Math.min(canvas.width, canvas.height) * 0.32;

    for (let t = 0; t < Math.PI * 2; t += 0.03) {

        for (let r = 0.25; r <= 1; r += 0.12) {

            const x =
                16 *
                Math.pow(Math.sin(t), 3);

            const y =
                13 * Math.cos(t)
                - 5 * Math.cos(2 * t)
                - 2 * Math.cos(3 * t)
                - Math.cos(4 * t);

            points.push({
                x:
                    canvas.width / 2 +
                    x * size * r / 18,

                y:
                    canvas.height / 2 -
                    y * size * r / 18,

                delay:
                    Math.random() * 1500
            });
        }
    }
}

createHeart();

function drawHeart(time) {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    const breathe =
        1 +
        Math.sin(time * 0.001)
        * 0.025;

    ctx.save();

    ctx.translate(
        canvas.width / 2,
        canvas.height / 2
    );

    ctx.scale(
        breathe,
        breathe
    );

    ctx.translate(
        -canvas.width / 2,
        -canvas.height / 2
    );

    points.forEach(point => {

        let alpha = 0;

        if (revealed) {

            alpha =
                Math.min(
                    1,
                    (
                        time -
                        startTime -
                        point.delay
                    ) / 2500
                );
        }

        if (alpha <= 0) return;

        ctx.globalAlpha = alpha;

        ctx.fillStyle = "#ff4d6d";

        ctx.shadowColor = "#ff4d6d";
        ctx.shadowBlur = 14;

        ctx.font =
            "8px Arial";

        ctx.fillText(
            "i love you",
            point.x,
            point.y
        );
    });

    ctx.restore();

    requestAnimationFrame(
        drawHeart
    );
}

requestAnimationFrame(
    drawHeart
);

document
.getElementById("decryptBtn")
.addEventListener(
    "click",
    () => {

        const intro =
            document.getElementById(
                "intro"
            );

        intro.style.opacity = "0";

        setTimeout(
            () => {

                intro.style.display =
                    "none";

                revealed = true;

                startTime =
                    performance.now();

            },
            1500
        );
    }
);
