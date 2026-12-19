const area = document.getElementById("christmas-tree");

const canvas = document.createElement("canvas");
area.appendChild(canvas);

const ctx = canvas.getContext("2d");

const width = 650;
const height = 430;

canvas.width = width;
canvas.height = height;
canvas.style.width = "100%";
canvas.style.height = "100%";

let angle = 0;

const particles = [];

for (let i = 0; i < 1800; i++) {
    const y = Math.random() * 1.8;

    particles.push({
        y: y,
        radius: Math.sqrt(Math.random()),
        theta: Math.random() * Math.PI * 2,
        size: Math.random() * 2 + 1,
        color: ["#00ff88", "#00cc66", "#ffffff", "#ffd700"][
            Math.floor(Math.random() * 4)
        ]
    });
}

const lights = [];

for (let i = 0; i < 120; i++) {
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

    // Golden star
    ctx.save();
    ctx.fillStyle = "#ffd700";
    ctx.shadowColor = "gold";
    ctx.shadowBlur = 25;

    ctx.beginPath();

    for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 20 : 9;
        const a = i * Math.PI / 5 - Math.PI / 2;

        const x = centerX + Math.cos(a) * r;
        const y = centerY - 165 + Math.sin(a) * r;

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }

    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Green tree particles
    for (const p of particles) {
        const a = p.theta + angle;

        const r = p.radius * 150 * (p.y / 1.8);

        const x = centerX + Math.cos(a) * r;
        const y = centerY - 145 + p.y * 170;

        const depth = 1 + Math.sin(a) * 0.3;

        ctx.beginPath();
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.85;
        ctx.shadowBlur = 5;
        ctx.shadowColor = p.color;

        ctx.arc(x, y, p.size * depth, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    // Colorful Christmas lights
    for (const light of lights) {
        const a = light.angle + angle;

        const r = 150 * (light.y / 1.8);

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

    // Tree trunk
    ctx.fillStyle = "#8b542b";
    ctx.fillRect(centerX - 18, centerY + 190, 36, 45);

    // Rotation
    angle += 0.008;

    requestAnimationFrame(drawTree);
}

drawTree();
