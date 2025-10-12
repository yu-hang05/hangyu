// Canvas drawing functionality
document.addEventListener('DOMContentLoaded', function() {
  const canvas = document.getElementById('drawing-canvas');
  const ctx = canvas.getContext('2d');
  
  // Set canvas size to match container
  function resizeCanvas() {
    const container = canvas.parentElement;
    canvas.width = container.clientWidth;
    canvas.height = container.clientHeight;
    
    // Set a white background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  
  // Initial resize
  resizeCanvas();
  
  // Resize on window resize
  window.addEventListener('resize', resizeCanvas);
  
  // Drawing state
  let isDrawing = false;
  let lastX = 0;
  let lastY = 0;
  let currentTool = 'pen';
  let penColor = '#000000';
  let penSize = 5;
  
  // Set initial tool buttons
  document.querySelectorAll('.tool-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.tool-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      currentTool = this.dataset.tool;
    });
  });
  
  // Color picker events
  document.getElementById('pen-color').addEventListener('input', function() {
    penColor = this.value;
    document.getElementById('mobile-pen-color').value = penColor;
  });
  
  document.getElementById('mobile-pen-color').addEventListener('input', function() {
    penColor = this.value;
    document.getElementById('pen-color').value = penColor;
  });
  
  // Pen size events
  document.getElementById('pen-size').addEventListener('input', function() {
    penSize = this.value;
    document.getElementById('pen-size-value').textContent = penSize + 'px';
    document.getElementById('mobile-pen-size').value = penSize;
    document.getElementById('mobile-pen-size-value').textContent = penSize + 'px';
  });
  
  document.getElementById('mobile-pen-size').addEventListener('input', function() {
    penSize = this.value;
    document.getElementById('pen-size-value').textContent = penSize + 'px';
    document.getElementById('pen-size').value = penSize;
    document.getElementById('mobile-pen-size-value').textContent = penSize + 'px';
  });
  
  // Clear canvas
  document.getElementById('clear-canvas').addEventListener('click', function() {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  });
  
  document.getElementById('mobile-clear-canvas').addEventListener('click', function() {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  });
  
  // Mobile menu toggle
  document.getElementById('menu-toggle').addEventListener('click', function() {
    document.getElementById('mobile-menu').style.display = 'block';
    setTimeout(() => {
      document.querySelector('.mobile-menu-content').classList.add('active');
    }, 10);
  });
  
  document.getElementById('close-menu').addEventListener('click', function() {
    document.querySelector('.mobile-menu-content').classList.remove('active');
    setTimeout(() => {
      document.getElementById('mobile-menu').style.display = 'none';
    }, 300);
  });
  
  // Drawing functions
  function startDrawing(e) {
    isDrawing = true;
    [lastX, lastY] = [e.offsetX, e.offsetY];
  }
  
  function draw(e) {
    if (!isDrawing) return;
    
    ctx.lineWidth = penSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    if (currentTool === 'pen') {
      ctx.strokeStyle = penColor;
      ctx.globalCompositeOperation = 'source-over';
    } else if (currentTool === 'eraser') {
      ctx.strokeStyle = '#ffffff';
      ctx.globalCompositeOperation = 'destination-out';
    }
    
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke();
    
    [lastX, lastY] = [e.offsetX, e.offsetY];
  }
  
  function stopDrawing() {
    isDrawing = false;
  }
  
  // Event listeners for drawing
  canvas.addEventListener('mousedown', startDrawing);
  canvas.addEventListener('mousemove', draw);
  canvas.addEventListener('mouseup', stopDrawing);
  canvas.addEventListener('mouseout', stopDrawing);
  
  // Export functions
  function exportCanvas(format) {
    const link = document.createElement('a');
    link.download = `canvas-drawing.${format}`;
    
    switch(format) {
      case 'png':
        link.href = canvas.toDataURL('image/png');
        break;
      case 'jpeg':
        link.href = canvas.toDataURL('image/jpeg', 0.9);
        break;
      case 'webp':
        link.href = canvas.toDataURL('image/webp', 0.9);
        break;
    }
    
    link.click();
  }
  
  // Export button events
  document.getElementById('export-png').addEventListener('click', () => exportCanvas('png'));
  document.getElementById('export-jpeg').addEventListener('click', () => exportCanvas('jpeg'));
  document.getElementById('export-webp').addEventListener('click', () => exportCanvas('webp'));
  
  document.getElementById('mobile-export-png').addEventListener('click', () => {
    exportCanvas('png');
    closeMobileMenu();
  });
  
  document.getElementById('mobile-export-jpeg').addEventListener('click', () => {
    exportCanvas('jpeg');
    closeMobileMenu();
  });
  
  document.getElementById('mobile-export-webp').addEventListener('click', () => {
    exportCanvas('webp');
    closeMobileMenu();
  });
  
  function closeMobileMenu() {
    document.querySelector('.mobile-menu-content').classList.remove('active');
    setTimeout(() => {
      document.getElementById('mobile-menu').style.display = 'none';
    }, 300);
  }
});