const canvas = document.getElementById("heartCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];

let animationStarted = false;

class Particle {

    constructor(targetX, targetY) {

        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;

        this.targetX = targetX;
        this.targetY = targetY;

        this.speed = 0.012 + Math.random() * 0.01;
    }

    update() {

        this.x +=
            (this.targetX - this.x)
            * this.speed;

        this.y +=
            (this.targetY - this.y)
            * this.speed;
    }

    draw(scale) {

        ctx.save();

        ctx.translate(
            canvas.width / 2,
            canvas.height / 2
        );

        ctx.scale(scale, scale);

        ctx.translate(
            -canvas.width / 2,
            -canvas.height / 2
        );

        ctx.fillStyle = "#ff3355";

        ctx.shadowColor = "#ff3355";
        ctx.shadowBlur = 12;

        ctx.font = "8px Arial";

        ctx.fillText(
            "i love you",
            this.x,
            this.y
        );

        ctx.restore();
    }
}

function createHeart() {

    particles.length = 0;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    for (
        let layer = 0.03;
        layer <= 1;
        layer += 0.03
    ) {

        for (
            let t = 0;
            t < Math.PI * 2;
            t += 0.015
        ) {

            const x =
                16 *
                Math.pow(
                    Math.sin(t),
                    3
                );

            const y =
                13 * Math.cos(t)
                - 5 * Math.cos(2 * t)
                - 2 * Math.cos(3 * t)
                - Math.cos(4 * t);

            const scale =
                24 * layer;

            particles.push(
                new Particle(
                    centerX + x * scale,
                    centerY - y * scale
                )
            );
        }
    }
}

function animate(time) {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    const pulse =
        1 +
        Math.sin(time * 0.0008)
        * 0.03;

    particles.forEach(
        particle => {

            particle.update();
            particle.draw(pulse);

        }
    );

    requestAnimationFrame(
        animate
    );
}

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

        intro.style.transform =
            "translate(-50%,-55%)";

        setTimeout(
            () => {

                intro.style.display =
                    "none";

                createHeart();

                document
                .getElementById(
                    "status"
                )
                .style.opacity = "1";

                if (
                    !animationStarted
                ) {

                    animationStarted =
                        true;

                    requestAnimationFrame(
                        animate
                    );
                }

            },
            2000
        );
    }
);

window.addEventListener(
    "resize",
    () => {

        canvas.width =
            window.innerWidth;

        canvas.height =
            window.innerHeight;

        createHeart();
    }
);
