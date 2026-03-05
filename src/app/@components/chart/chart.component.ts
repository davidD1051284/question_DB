import { Component } from '@angular/core';
import Chart from 'chart.js/auto';

interface picture {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor: string[];
    hoverOffset: number;
  }[];
}


@Component({
  selector: 'app-chart',
  imports: [],
  templateUrl: './chart.component.html',
  styleUrl: './chart.component.scss'
})

export class ChartComponent{

  picture_arr: picture[] = [];

  ngAfterViewInit(): void {
    // 獲取 canvas 元素

    for(let i = 0; i < this.chartArr.length; i++){
      let ctx_arr = document.getElementById(this.chartArr[i].id) as HTMLCanvasElement;

      // 設定數據
      let data = {
        // x 軸文字
        labels: this.chartArr[i].labels,
        datasets: [
          {
            // 上方分類文字
            label: this.chartArr[i].label,
            // 數據
            data: this.chartArr[i].data,
            // 線與邊框顏色
            backgroundColor:this.chartArr[i].backgroundColor,
            //設定hover時的偏移量，滑鼠移上去表會偏移，方便觀看選種的項目
            hoverOffset: 4,
          },
        ],
      };


      // 創建圖表
      let chart = new Chart(ctx_arr, {
        //pie是圓餅圖,doughnut是環狀圖
        type: 'pie',
        data: data,
      });
    }

  }

  chartArr = [
    {
      id: '1',
      labels:['breakfast', 'lunch', 'dinner'],
      label: 'cost',
      data:[200,680,1000],
      backgroundColor: ['rgb(255, 99, 132)', 'rgb(54, 162, 235)','rgb(255, 205, 86)',],
      hoverOffset: 4,
    },
    {
      id: '2',
      labels:['sleep', 'fuck', 'fight'],
      label: 'hobbit',
      data:[12,6,6],
      backgroundColor: ['rgb(255, 99, 132)', 'rgb(54, 162, 235)','rgb(255, 205, 86)',],
      hoverOffset: 4,
    },
  ]
}
