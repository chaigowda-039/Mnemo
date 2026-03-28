import React, { useRef, useEffect } from 'react';

const BrainBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    class Node {
      x: number;
      y: number;
      z: number;
      baseX: number;
      baseY: number;
      baseZ: number;

      constructor(x: number, y: number, z: number) {
        this.baseX = x;
        this.baseY = y;
        this.baseZ = z;
        this.x = x;
        this.y = y;
        this.z = z;
      }
    }

    const nodes: Node[] = [];
    const numNodes = 150;
    const radius = Math.min(width, height) * 0.3;

    // Distribute nodes roughly in a brain/sphere shape
    for (let i = 0; i < numNodes; i++) {
        const phi = Math.acos(-1 + (2 * i) / numNodes);
        const theta = Math.sqrt(numNodes * Math.PI) * phi;
        
        let x = radius * Math.cos(theta) * Math.sin(phi);
        let y = radius * Math.sin(theta) * Math.sin(phi);
        let z = radius * Math.cos(phi);
        
        // slight squish to make it wider (brain like)
        x *= 1.2;
        y *= 0.8;
  
        nodes.push(new Node(x, y, z));
    }

    let mouseX = width / 2;
    let mouseY = height / 2;
    let hue = 140; // Default green-ish hue
    
    const handleMouseMove = (e: MouseEvent) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        // interactive color shift based on mouse interaction
        hue = (e.clientX / width) * 360; 
    };
    
    const handleTouchMove = (e: TouchEvent) => {
        if(e.touches.length > 0) {
            mouseX = e.touches[0].clientX;
            mouseY = e.touches[0].clientY;
            hue = (mouseX / width) * 360;
        }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('resize', () => {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    });

    let angleX = 0;
    let angleY = 0;

    const render = () => {
        ctx.clearRect(0, 0, width, height);

        // Auto rotate
        angleY += 0.002;
        angleX += 0.001;

        const centerX = width / 2;
        const centerY = height / 2;

        const projectedNodes = nodes.map(node => {
            // Rotate X
            let y1 = node.baseY * Math.cos(angleX) - node.baseZ * Math.sin(angleX);
            let z1 = node.baseY * Math.sin(angleX) + node.baseZ * Math.cos(angleX);
            
            // Rotate Y
            let x2 = node.baseX * Math.cos(angleY) + z1 * Math.sin(angleY);
            let z2 = -node.baseX * Math.sin(angleY) + z1 * Math.cos(angleY);

            // Perspective
            const fov = 800;
            const scale = fov / (fov + z2);

            return {
                x: centerX + x2 * scale,
                y: centerY + y1 * scale,
                z: z2,
                scale
            };
        });

        // Draw connections (links)
        ctx.lineWidth = 1;
        for (let i = 0; i < projectedNodes.length; i++) {
            for (let j = i + 1; j < projectedNodes.length; j++) {
                const dx = projectedNodes[i].x - projectedNodes[j].x;
                const dy = projectedNodes[i].y - projectedNodes[j].y;
                const distSq = dx * dx + dy * dy;
                
                if (distSq < 15000) {
                    // Interaction: if mouse is near connection, highlight it
                    const mx = (projectedNodes[i].x + projectedNodes[j].x) / 2;
                    const my = (projectedNodes[i].y + projectedNodes[j].y) / 2;
                    const mouseDistSq = (mx - mouseX) ** 2 + (my - mouseY) ** 2;

                    let opacity = 1 - Math.sqrt(distSq) / Math.sqrt(15000);
                    let strokeStyle = `hsla(${hue}, 80%, 60%, ${opacity * 0.3})`;
                    
                    if (mouseDistSq < 20000) {
                        strokeStyle = `hsla(${(hue + 180) % 360}, 100%, 70%, ${opacity * 0.8})`;
                        ctx.lineWidth = 2;
                    } else {
                        ctx.lineWidth = 0.5;
                    }

                    ctx.beginPath();
                    ctx.strokeStyle = strokeStyle;
                    ctx.moveTo(projectedNodes[i].x, projectedNodes[i].y);
                    ctx.lineTo(projectedNodes[j].x, projectedNodes[j].y);
                    ctx.stroke();
                }
            }
        }

        // Draw nodes
        projectedNodes.forEach(node => {
            const rad = Math.max(0.5, 3 * node.scale);
            ctx.beginPath();
            ctx.fillStyle = `hsla(${hue}, 70%, 70%, ${0.5 + node.scale * 0.5})`;
            ctx.arc(node.x, node.y, rad, 0, Math.PI * 2);
            ctx.fill();
        });

        requestAnimationFrame(render);
    };

    render();

    return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 z-0 pointer-events-auto mix-blend-screen"
      style={{ opacity: 0.6 }}
    />
  );
};

export default BrainBackground;
