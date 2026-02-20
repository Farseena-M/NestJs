import { Injectable } from '@nestjs/common';
import { ChartJSNodeCanvas } from 'chartjs-node-canvas';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import * as fs from 'fs';

@Injectable()
export class PdfService {
    private readonly width = 600;
    private readonly height = 400;
    private chartCanvas: ChartJSNodeCanvas;

    constructor() {
        this.chartCanvas = new ChartJSNodeCanvas({
            width: this.width,
            height: this.height,
            backgroundColour: 'white',
        });
    }

    private async generateChart(data: {
        labels: string[];
        revenue: number[];
        expense: number[];
        profit: number[];
        loss: number[];
        trend: number[];
    }): Promise<Buffer> {
        // const config: any = {
        //     type: 'bar',
        //     data: {
        //         labels: ['Red', 'Blue', 'Yellow', 'Green'],
        //         datasets: [
        //             {
        //                 label: 'Votes',
        //                 data: [12, 19, 3, 5],
        //                 backgroundColor: ['red', 'blue', 'yellow', 'green'],
        //             },
        //         ],
        //     },
        // };

        // const config: any = {
        //     type: 'line',   
        //     data: {
        //         labels: ['January', 'February', 'March', 'April'],
        //         datasets: [
        //             {
        //                 label: 'Sales',
        //                 data: [10, 25, 15, 30],
        //                 borderColor: 'blue',
        //                 backgroundColor: 'lightblue',
        //                 fill: false, 
        //             },
        //         ],
        //     },
        // };


        // const datas = [12, 25, 12, 5]
        // const config: any = {
        //     type: 'pie',
        //     data: {
        //         labels: ['Red', 'Blue', 'Yellow', 'Green'],
        //         datasets: [
        //             {
        //                 label: 'Votes',
        //                 data: datas,
        //                 backgroundColor: ['red', 'blue', 'yellow', 'green'],
        //             },
        //         ],
        //     },
        // };


        // const config: any = {
        //     type: 'doughnut',  
        //     data: {
        //         labels: ['Red', 'Blue', 'Yellow', 'Green'],
        //         datasets: [
        //             {
        //                 label: 'Votes',
        //                 data: [12, 19, 3, 5],
        //                 backgroundColor: ['red', 'blue', 'yellow', 'green'],
        //             },
        //         ],
        //     },
        // };


        // const config: any = {
        //     type: 'radar',
        //     data: {
        //         labels: ['Running', 'Swimming', 'Eating', 'Cycling'],
        //         datasets: [
        //             {
        //                 label: 'Activity',
        //                 data: [20, 10, 4, 2],
        //                 backgroundColor: 'rgba(34,202,236,0.2)',
        //                 borderColor: 'rgb(34,202,236)',
        //             },
        //         ],
        //     },
        // };

        const allValues = [
            ...data.revenue,
            ...data.expense,
            ...data.profit,
            ...data.loss,
            ...data.trend,
        ];

        const maxValue = Math.ceil(Math.max(...allValues) / 1000) * 1000;
        const minValue = Math.floor(Math.min(...allValues) / 1000) * 1000;

        const config: any = {
            type: 'bar',
            data: {
                labels: data.labels,
                datasets: [
                    {
                        label: 'Revenue',
                        data: data.revenue,
                        backgroundColor: '#1E90FF',
                        borderRadius: 5,
                        order: 1,
                    },
                    {
                        label: 'Expense',
                        data: data.expense,
                        backgroundColor: '#FFA500',
                        borderRadius: 5,
                        order: 2,
                    },
                    {
                        label: 'Profit',
                        data: data.profit,
                        backgroundColor: '#32CD32',
                        borderRadius: 5,
                        order: 3,
                    },
                    {
                        label: 'Loss',
                        data: data.loss,
                        backgroundColor: '#FF0000',
                        borderRadius: 5,
                        order: 4,
                    },
                    {
                        label: 'Revenue Trend',
                        type: 'line',
                        data: data.trend,
                        borderColor: '#000000',
                        backgroundColor: '#000000',
                        fill: false,
                        tension: 0.4,
                        pointBackgroundColor: '#000000',
                        pointRadius: 5,
                        borderWidth: 2,
                        yAxisID: 'y',
                        order: 5,
                    },
                ],
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { boxWidth: 15 },
                    },
                },
                scales: {
                    x: {
                        title: {
                            display: true,
                            // text: 'Quarter',
                        },
                        grid: { display: false },
                    },
                    y: {
                        type: 'linear',
                        title: {
                            display: true,
                            text: 'Amount (AED)',
                        },
                        min: minValue,
                        max: maxValue,
                        ticks: {
                            callback: (value) => {
                                const val = Number(value);
                                if (val >= 1000 || val <= -1000) return `${val / 1000}K`;
                                if (val === 0) return '0';
                                return val.toString();
                            },
                        },
                        grid: { color: '#eee' },
                    },
                },
            },
        };


        return this.chartCanvas.renderToBuffer(config);
    }

    async generatePdfWithChart(): Promise<Buffer> {
        //  Static data for now (can be replaced with dynamic data later)
        const chartData = {
            labels: ['Q1', 'Q2', 'Q3', 'Q4'],
            revenue: [10000, 0, 2000, 0],
            expense: [0, 0, 3000, 0],
            profit: [3000, 0, 0, 0],
            loss: [0, 0, -2000, 0],
            trend: [10500, 0, 1500, 0],
        };
        // Step 1: Create chart image
        const chartImage = await this.generateChart(chartData);

        // Step 2: Create PDF
        const pdfDoc = await PDFDocument.create();
        const page = pdfDoc.addPage([1000, 600]);

        // Step 3: Embed chart
        const pngImage = await pdfDoc.embedPng(chartImage);

        //Resizes the chart to 80% of original size
        const { width, height } = pngImage.scale(0.8);

        // Embed a font
        const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

        // Draw chart
        page.drawImage(pngImage, {
            x: 150,
            y: 150,
            width,
            height,
        });

        // Add some text
        page.drawText('Report with Chart', {
            x: 300,
            y: 550,
            size: 25,
            font: font,
            color: rgb(0.2, 0.6, 0.9),
            opacity: 0.9,
        });

        // Step 4: Save
        const pdfBytes = await pdfDoc.save();
        return Buffer.from(pdfBytes);
    }

    async savePdfToFile(filename: string): Promise<void> {
        const pdfBuffer = await this.generatePdfWithChart();
        fs.writeFileSync(filename, pdfBuffer);
    }
}
