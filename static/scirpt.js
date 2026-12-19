const canvas = document.createElement("canvas");
const treeArea = document.getElementById("christmas-tree");

treeArea.appendChild(canvas);

const ctx = canvas.getContext("2d");

let width = 650;
let height = 430;

canvas.width = width;
canvas.height = height;
canvas.style.width = "100%";
canvas.style.height = "100%";

let angle = 0;

const particles = [];

for (let i = 0; i < 1800; i++) {
    const y = Math.random() * 1.8;
    const radius = Math.sqrt(Math.random()) * (1 - y / 2);
    const theta = Math.random() * Math.PI * 2;

    particles.push({
        y,
        radius,
        theta,
        color: ["#00ff88", "#00cc66", "#ffffff", "#ffd700"][
            Math.floor(Math.random() * 4)
        ],
        size: Math.random() * 2 + 1
    });
}

const lights = [];

for (let i = 0; i < 100; i++) {
    lights.push({
        y: Math.random() * 1.8,
        angle: Math.random() * Math.PI * 2,
        color: ["#ff3030", "#ffd700", "#00d9ff", "#ffffff"][
            Math.floor(Math.random() * 4)
        ]
    });
}

function drawTree() {
    ctx.clearRect(0, 0, width, height);

    const centerX = width / 2;
    const centerY = height / 2;

    // Star
    ctx.save();
    ctx.shadowBlur = 25;
    ctx.shadowColor = "gold";
    ctx.fillStyle = "#ffd700";

    ctx.beginPath();

    for (let i = 0; i < 10; i++) {
        const radius = i % 2 === 0 ? 20 : 9;
        const a = i * Math.PI / 5 - Math.PI / 2;

        const x = centerX + Math.cos(a) * radius;
        const y = centerY - 165 + Math.sin(a) * radius;

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }

    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Tree particles
    for (const p of particles) {
        const a = p.theta + angle;

        const r = p.radius * (150 * (1 - p.y / 2));

        const x3 = Math.cos(a) * r;
        const z3 = Math.sin(a) * r;

        const x = centerX + x3;
        const y = centerY - 145 + p.y * 170;

        const depth = 1 + z3 / 500;

        ctx.beginPath();
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0.35, depth);
        ctx.shadowBlur = 5;
        ctx.shadowColor = p.color;
        ctx.arc(x, y, p.size * depth, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    // Colorful lights
    for (const light of lights) {
        const a = light.angle + angle;

        const r = 150 * (1 - light.y / 2);

        const x = centerX + Math.cos(a) * r;
        const y = centerY - 145 + light.y * 170;

        ctx.beginPath();
        ctx.fillStyle = light.color;
        ctx.shadowBlur = 15;
        ctx.shadowColor = light.color;
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.shadowBlur = 0;

    // Trunk
    ctx.fillStyle = "#8b542b";
    ctx.fillRect(centerX - 18, centerY + 190, 36, 45);

    // Rotation
    angle += 0.008;

    requestAnimationFrame(drawTree);
}

drawTree();
