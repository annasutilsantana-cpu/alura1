// Variáveis globais
let monalisaSketch;
let canvasWidth = 800;
let canvasHeight = 800;

// Função para calcular o ângulo dos olhos em relação ao mouse
function getEyeAngle(eyeX, eyeY, mouseX, mouseY) {
    return atan2(mouseY - eyeY, mouseX - eyeX);
}

// Função para obter a posição da pupila dentro do olho
function getPupilPosition(eyeX, eyeY, angle, maxDistance) {
    return {
        x: eyeX + cos(angle) * maxDistance,
        y: eyeY + sin(angle) * maxDistance
    };
}

// Sketch do p5.js
const sketch = (p) => {
    p.setup = function() {
        // Responsividade do canvas
        canvasWidth = min(window.innerWidth - 40, 800);
        canvasHeight = canvasWidth;
        
        let container = document.getElementById('p5-container');
        let canvas = p.createCanvas(canvasWidth, canvasHeight);
        canvas.parent('p5-container');
        
        p.smooth();
    };

    p.draw = function() {
        // Fundo gradiente
        background(245, 230, 210);
        
        // Desenhar pintura
        drawMonaLisa(p);
    };

    p.windowResized = function() {
        if (p.windowWidth < 900) {
            canvasWidth = min(window.innerWidth - 40, 800);
            canvasHeight = canvasWidth;
            p.resizeCanvas(canvasWidth, canvasHeight);
        }
    };
};

// Função para desenhar a Mona Lisa
function drawMonaLisa(p) {
    const centerX = canvasWidth / 2;
    const centerY = canvasHeight / 2;
    const scale = canvasWidth / 800;
    
    // Cabeça (círculo)
    p.fill(230, 190, 150);
    p.stroke(150, 100, 70);
    p.strokeWeight(2 * scale);
    const headRadius = 120 * scale;
    p.ellipse(centerX, centerY, headRadius * 2, headRadius * 2);
    
    // Pescoço
    p.fill(220, 180, 140);
    p.noStroke();
    p.rect(centerX - 40 * scale, centerY + 100 * scale, 80 * scale, 80 * scale);
    
    // Ombros (triângulo com transição suave)
    p.fill(120, 80, 60);
    p.beginShape();
    p.vertex(centerX - 150 * scale, centerY + 180 * scale);
    p.vertex(centerX + 150 * scale, centerY + 180 * scale);
    p.vertex(centerX, centerY + 280 * scale);
    p.endShape(p.CLOSE);
    
    // Cabelo
    p.fill(60, 40, 20);
    p.stroke(40, 20, 0);
    p.strokeWeight(2 * scale);
    p.arc(centerX, centerY, headRadius * 2.1, headRadius * 2, PI, TWO_PI, p.CHORD);
    
    // Cabelo ao redor da face
    p.noFill();
    p.stroke(60, 40, 20);
    p.strokeWeight(3 * scale);
    p.arc(centerX - 100 * scale, centerY - 50 * scale, 60 * scale, 80 * scale, 0, PI);
    p.arc(centerX + 100 * scale, centerY - 50 * scale, 60 * scale, 80 * scale, 0, PI);
    
    // Rosto (aplicar sombreado)
    p.fill(235, 195, 160);
    p.noStroke();
    
    // Sombreado lateral (esquerdo)
    p.fill(210, 170, 135, 100);
    p.arc(centerX - 110 * scale, centerY, 80 * scale, 120 * scale, 0, PI);
    
    // Testa
    const testaY = centerY - 80 * scale;
    p.fill(240, 200, 165);
    p.noStroke();
    p.ellipse(centerX, testaY, 140 * scale, 70 * scale);
    
    // Olhos - Posições
    const olhoEsquerdoX = centerX - 50 * scale;
    const olhoDireitoX = centerX + 50 * scale;
    const olhosY = centerY - 40 * scale;
    const olhoRaio = 18 * scale;
    
    // Desenhar Olhos
    drawOlho(p, olhoEsquerdoX, olhosY, olhoRaio, scale);
    drawOlho(p, olhoDireitoX, olhosY, olhoRaio, scale);
    
    // Nariz
    drawNariz(p, centerX, centerY, scale);
    
    // Boca (sorriso enigmático)
    drawBoca(p, centerX, centerY, scale);
    
    // Sobrancelhas
    drawSobrancelhas(p, olhoEsquerdoX, olhoDireitoX, olhosY, scale);
    
    // Detalhes adicionais (sombreados)
    p.fill(200, 150, 100, 80);
    p.noStroke();
    p.ellipse(centerX - 80 * scale, centerY + 20 * scale, 50 * scale, 100 * scale);
}

// Função para desenhar os olhos com pupilas que seguem o mouse
function drawOlho(p, x, y, raio, scale) {
    // Branco do olho
    p.fill(255);
    p.stroke(100, 70, 50);
    p.strokeWeight(1.5 * scale);
    p.ellipse(x, y, raio * 2, raio * 2);
    
    // Calcular ângulo para a pupila seguir o mouse
    const angle = getEyeAngle(x, y, p.mouseX, p.mouseY);
    
    // Distância máxima da pupila do centro (limitada para não sair do olho)
    const maxDist = raio * 0.5;
    const pupilPos = getPupilPosition(x, y, angle, maxDist);
    
    // Íris (cor castanha)
    p.fill(101, 67, 33);
    p.noStroke();
    const irisRaio = raio * 0.6;
    p.ellipse(pupilPos.x, pupilPos.y, irisRaio * 2, irisRaio * 2);
    
    // Pupila (preta)
    p.fill(20);
    const pupilaRaio = raio * 0.35;
    p.ellipse(pupilPos.x, pupilPos.y, pupilaRaio * 2, pupilaRaio * 2);
    
    // Reflexo de luz (brilho)
    p.fill(255, 255, 255, 200);
    p.noStroke();
    const reflexoX = pupilPos.x - pupilaRaio * 0.5;
    const reflexoY = pupilPos.y - pupilaRaio * 0.5;
    p.ellipse(reflexoX, reflexoY, pupilaRaio * 0.6, pupilaRaio * 0.6);
}

// Função para desenhar o nariz
function drawNariz(p, x, y, scale) {
    p.stroke(180, 120, 80);
    p.strokeWeight(2 * scale);
    p.noFill();
    
    // Linha central do nariz
    p.line(x, y - 20 * scale, x, y + 30 * scale);
    
    // Asas do nariz
    p.noStroke();
    p.fill(210, 160, 110);
    
    p.ellipse(x - 12 * scale, y + 25 * scale, 10 * scale, 8 * scale);
    p.ellipse(x + 12 * scale, y + 25 * scale, 10 * scale, 8 * scale);
}

// Função para desenhar a boca (sorriso enigmático)
function drawBoca(p, x, y, scale) {
    p.stroke(180, 80, 80);
    p.strokeWeight(2.5 * scale);
    p.noFill();
    
    // Sorriso (curva de Bezier para efeito mais suave)
    p.beginShape();
    p.curveVertex(x - 50 * scale, y + 60 * scale);
    p.curveVertex(x - 40 * scale, y + 70 * scale);
    p.curveVertex(x, y + 75 * scale);
    p.curveVertex(x + 40 * scale, y + 70 * scale);
    p.curveVertex(x + 50 * scale, y + 60 * scale);
    p.endShape();
    
    // Preenchimento da boca com cor rosa clara
    p.fill(230, 150, 150, 100);
    p.arc(x, y + 67 * scale, 80 * scale, 30 * scale, 0, PI, p.CHORD);
}

// Função para desenhar as sobrancelhas
function drawSobrancelhas(p, x1, x2, y, scale) {
    p.stroke(60, 40, 20);
    p.strokeWeight(3 * scale);
    p.noFill();
    
    // Sobrancelha esquerda
    p.arc(x1, y - 35 * scale, 40 * scale, 25 * scale, PI, TWO_PI);
    
    // Sobrancelha direita
    p.arc(x2, y - 35 * scale, 40 * scale, 25 * scale, PI, TWO_PI);
}

// Inicializar o sketch
function setup() {
    new p5(sketch);
}

// Executar setup quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup);
} else {
    setup();
}