import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Task {
  description: string;
  title: string;
  isComplete: boolean;
  dueDate: Date;
}

@Component({
  selector: 'app-task-list',
  imports: [CommonModule],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent {

  tasks: Task[] = [
    { description: "פרויקט Angoular", title: 'לסיים את הפרויקט', isComplete: false, dueDate: new Date('2024-05-10') },
    { description: "node .js", title: 'לעבור על הקוד', isComplete: true, dueDate: new Date('2024-05-01') },
    { description: "c# H.W", title: 'לעדכן גרסה', isComplete: false, dueDate: new Date('2023-12-31') } 
  ]

  toggleComplete(task: Task) {
    task.isComplete = !task.isComplete;
  }
}
