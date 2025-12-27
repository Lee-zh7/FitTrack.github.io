// 数据结构示例
const userData = {
  id: "user_001",
  profile: {
    name: "张三",
    age: 25,
    gender: "male",
    height: 175, // cm
    weight: 70,  // kg
    bodyFat: 18, // %
    goals: ["增肌", "提高耐力"]
  },
  
  workoutPlans: [
    {
      id: "plan_001",
      name: "胸肌训练日",
      type: "strength",
      exercises: [
        {
          id: "bench_press",
          name: "平板卧推",
          sets: 4,
          reps: "8-12",
          weight: 60, // kg
          rest: 90    // 秒
        }
      ]
    }
  ],
  
  workoutHistory: [
    {
      date: "2023-11-15",
      planId: "plan_001",
      exercises: [
        {
          name: "平板卧推",
          actualSets: 4,
          actualReps: [10, 10, 8, 8],
          weightUsed: [60, 60, 65, 65]
        }
      ],
      notes: "状态不错，最后一组有些吃力"
    }
  ],
  
  bodyRecords: [
    { date: "2023-11-01", weight: 70, bodyFat: 18 },
    { date: "2023-11-08", weight: 69.5, bodyFat: 17.5 }
  ],
  
  achievements: [
    { id: "streak_7", name: "坚持一周", earned: true, date: "2023-11-07" },
    { id: "total_workout_10", name: "完成10次训练", earned: true, date: "2023-11-10" }
  ]
};

class WorkoutTimer {
  constructor() {
    this.currentExercise = null;
    this.currentSet = 1;
    this.isResting = false;
    this.timer = null;
    this.timeLeft = 0;
  }
  
  startExercise(exercise, totalSets) {
    this.currentExercise = exercise;
    this.totalSets = totalSets;
    this.currentSet = 1;
    this.showExerciseInfo();
    this.startWorkSet();
  }
  
  startWorkSet() {
    this.isResting = false;
    this.showMessage(`第 ${this.currentSet} 组，开始！`);
    this.playSound('start');
  }
  
  startRestPeriod(restTime) {
    this.isResting = true;
    this.timeLeft = restTime;
    this.showMessage(`第 ${this.currentSet} 组完成，休息 ${restTime} 秒`);
    this.startCountdown();
  }
  
  startCountdown() {
    this.timer = setInterval(() => {
      this.timeLeft--;
      this.updateTimerDisplay();
      
      if (this.timeLeft <= 0) {
        clearInterval(this.timer);
        this.currentSet++;
        
        if (this.currentSet <= this.totalSets) {
          this.startWorkSet();
        } else {
          this.completeExercise();
        }
      }
    }, 1000);
  }
  
  completeExercise() {
    this.showMessage('训练完成！');
    this.saveWorkoutData();
    this.playSound('complete');
  }
}
class ExerciseViewer {
  constructor() {
    this.exercises = {
      bench_press: {
        name: "平板卧推",
        muscles: ["胸大肌", "三角肌前束", "肱三头肌"],
        steps: [
          "仰卧在平板凳上，双脚踩实地面",
          "握住杠铃，略宽于肩",
          "缓慢下放至胸部",
          "爆发力推起至起始位置"
        ],
        tips: [
          "保持肩胛骨收紧",
          "不要过度弓背",
          "肘部不要过度外展"
        ]
      }
    };
  }
  
  renderExercise3D(exerciseId) {
    // 使用CSS 3D或Three.js实现简单3D展示
    return `
      <div class="exercise-3d-view">
        <div class="muscle-highlight" data-muscle="chest">
          <div class="muscle-label">胸大肌</div>
        </div>
        <div class="animation-controls">
          <button class="play-btn">播放</button>
          <button class="slow-btn">慢放</button>
          <button class="rotate-btn">旋转</button>
        </div>
      </div>
    `;
  }
}
class FitnessChart {
  constructor() {
    this.charts = {};
  }
  
  renderWeightChart(data) {
    const ctx = document.getElementById('weight-chart').getContext('2d');
    this.charts.weight = new Chart(ctx, {
      type: 'line',
      data: {
        labels: data.map(d => d.date),
        datasets: [{
          label: '体重 (kg)',
          data: data.map(d => d.weight),
          borderColor: '#4CAF50',
          tension: 0.1
        }, {
          label: '体脂率 (%)',
          data: data.map(d => d.bodyFat),
          borderColor: '#FF9800',
          tension: 0.1
        }]
      },
      options: {
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: '身体数据变化趋势'
          }
        }
      }
    });
  }
  
  renderStrengthChart(exerciseData) {
    // 展示力量增长图表
  }
  
  renderWorkoutFrequency(data) {
    // 训练频率热力图
  }
}
class AchievementSystem {
  constructor() {
    this.achievements = {
      // 训练频率成就
      streak_3: { name: "连续训练3天", type: "streak", requirement: 3 },
      streak_7: { name: "坚持一周", type: "streak", requirement: 7 },
      streak_30: { name: "健身达人", type: "streak", requirement: 30 },
      
      // 训练量成就
      total_workout_10: { name: "完成10次训练", type: "volume", requirement: 10 },
      total_workout_50: { name: "完成50次训练", type: "volume", requirement: 50 },
      
      // 力量成就
      bench_press_100: { name: "卧推100kg", type: "strength", requirement: 100 },
      
      // 技能成就
      perfect_form: { name: "动作标准达人", type: "skill" }
    };
    
    this.userAchievements = JSON.parse(localStorage.getItem('achievements') || '{}');
  }
  
  checkAchievements(workoutData) {
    const newAchievements = [];
    
    // 检查连续训练
    const currentStreak = this.calculateStreak();
    if (currentStreak >= 3 && !this.userAchievements.streak_3) {
      newAchievements.push(this.achievements.streak_3);
    }
    
    // 检查总训练次数
    const totalWorkouts = this.getTotalWorkouts();
    if (totalWorkouts >= 10 && !this.userAchievements.total_workout_10) {
      newAchievements.push(this.achievements.total_workout_10);
    }
    
    // 颁发成就
    if (newAchievements.length > 0) {
      this.awardAchievements(newAchievements);
      this.showAchievementNotification(newAchievements);
    }
  }
  
  awardAchievements(achievements) {
    achievements.forEach(achievement => {
      this.userAchievements[achievement.name] = {
        earned: true,
        date: new Date().toISOString()
      };
    });
    
    localStorage.setItem('achievements', JSON.stringify(this.userAchievements));
  }
  
  showAchievementNotification(achievements) {
    achievements.forEach(achievement => {
      const notification = document.createElement('div');
      notification.className = 'achievement-notification';
      notification.innerHTML = `
        <div class="achievement-badge">🏆</div>
        <div class="achievement-text">
          <h3>成就解锁！</h3>
          <p>${achievement.name}</p>
        </div>
      `;
      
      document.body.appendChild(notification);
      
      // 动画效果
      setTimeout(() => notification.classList.add('show'), 100);
      setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
      }, 3000);
    });
  }
}
// js/fitness-app.js
const FitTrack = {
    // 初始化应用
    init() {
        this.checkFirstTime();
        this.loadUserData();
        this.setupEventListeners();
    },
    
    // 检查首次使用
    checkFirstTime() {
        if (!localStorage.getItem('fitTrackInitialized')) {
            this.showWelcomeTour();
            localStorage.setItem('fitTrackInitialized', 'true');
        }
    },
    
    // 加载用户数据
    loadUserData() {
        return JSON.parse(localStorage.getItem('fitTrackUser') || 'null');
    },
    
    // 保存用户数据
    saveUserData(data) {
        localStorage.setItem('fitTrackUser', JSON.stringify(data));
    }
};

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    FitTrack.init();
});