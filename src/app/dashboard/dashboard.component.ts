import { Component, AfterViewInit, ViewChild, ElementRef, OnDestroy } from '@angular/core';
import { Chart, ChartConfiguration, registerables } from 'chart.js';
import {CommonModule, DecimalPipe} from '@angular/common';
import {FormsModule} from '@angular/forms';
Chart.register(...registerables);



@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.component.html',
  imports: [DecimalPipe , CommonModule, FormsModule],
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements AfterViewInit, OnDestroy {

  totalStock = 1245;
  lowStock = 37;
  totalUsers = 5;
  totalInvoices = 33;

  invoices = [
    { no:'1001', date:'May 21, 2024', customer:'Doo Industries', amount:'$5,000' },
    { no:'1002', date:'May 18, 2024', customer:'Acme Corp', amount:'$3,750' },
    { no:'1003', date:'May 15, 2024', customer:'Gamma LLC', amount:'$1,400' }
  ];

  @ViewChild('lineCanvas') lineCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('doughnutCanvas') doughnutCanvas!: ElementRef<HTMLCanvasElement>;
  private lineChart?: Chart;
  private doughnutChart?: Chart;

  ngAfterViewInit(): void {
    const ctx = this.lineCanvas.nativeElement.getContext('2d')!;
    const gradient = ctx.createLinearGradient(0,0,0,300);
    gradient.addColorStop(0, 'rgba(37,99,235,0.15)');
    gradient.addColorStop(1, 'rgba(37,99,235,0)');

    const lineData = {
      labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul'],
      datasets: [{
        label: 'Stock Flow',
        data: [400,700,1100,1000,1200,1700,1500],
        borderColor: '#2563eb',
        backgroundColor: gradient,
        fill: true,
        tension: 0.35,
        pointBackgroundColor: '#fff',
        pointBorderColor: '#2563eb',
        pointRadius: 5
      }]
    } as ChartConfiguration<'line'>['data'];

    const lineOptions: ChartConfiguration<'line'>['options'] = {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false } as any },
        y: { grid: { color: '#eef2f7' } as any }
      }
    };

    this.lineChart = new Chart(ctx, { type: 'line', data: lineData, options: lineOptions });

    const ctx2 = this.doughnutCanvas.nativeElement.getContext('2d')!;
    const doughnutData = {
      labels: ['Electronics','Apparel','Toys','Other'],
      datasets: [{
        data: [45,25,18,12],
        backgroundColor: ['#2563eb','#10b981','#fb923c','#6366f1'],
        hoverOffset: 6
      }]
    } as ChartConfiguration<'doughnut'>['data'];

    this.doughnutChart = new Chart(ctx2, { type: 'doughnut', data: doughnutData, options: { responsive: true, plugins: { legend: { position: 'right' } } } });
  }

  ngOnDestroy(): void {
    this.lineChart?.destroy();
    this.doughnutChart?.destroy();
  }
}
