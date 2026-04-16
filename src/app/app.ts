import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import * as QRCode from 'qrcode';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements AfterViewInit {
  @ViewChild('canvas') canvas!: ElementRef<HTMLCanvasElement>;
  
  qrData = '00020101021126560008365PAYSV01090472682570208BCRESVS10302010404CASH0501N5204482953038405802SV5925Carlos Jose Tiznado Corve6012San salvador6212010130203P2P80460008365PAYSV0111Carlos Jose0215Tiznado Corvera81250008365PAYSV010990911.jpg82190008365PAYSV0103n/a83430008365PAYSV0127Carlos Jose TiznadoCorvera84210008365PAYSV01053515763043CA6';

  ngAfterViewInit() {
    this.generateQR();
  }

  generateQR() {
    QRCode.toCanvas(this.canvas.nativeElement, this.qrData, {
      width: 300,
      margin: 2
    }, (error) => {
      if (error) console.error(error);
    });
  }

  async shareQR() {
    const canvas = this.canvas.nativeElement;
    
    // Convertir canvas a Blob
    canvas.toBlob(async (blob) => {
      if (!blob) return;

      const file = new File([blob], 'qr-code.png', { type: 'image/png' });

      // Verificar si el navegador soporta compartir archivos
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            files: [file],
            title: 'Código QR de Pago',
            text: 'Aquí tienes mi código QR'
          });
        } catch (err) {
          console.error('Error al compartir:', err);
        }
      } else {
        alert('Tu navegador no soporta la función de compartir archivos de forma nativa.');
      }
    }, 'image/png');
  }
}