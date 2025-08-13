import { Component, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'angular-1';
  task = '';
  taskList: string[] = [];
  onEdit = false;
  editTaskId: null | number = null;
  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    console.log('rendering');
  }
  onupdateTask() {
    if (this.editTaskId != null && !isNaN(this.editTaskId)) {
      this.taskList[this.editTaskId] = this.task;
      this.task = '';
      this.onEdit = false;
    } else {
      alert('invalid edit task');
    }
  }
  onAddTask() {
    if (!this.task) return alert('Enter Task before submit');

    this.taskList = [...this.taskList, this.task];
    this.task = '';
  }
  onTaskChange() {
    console.log('Task changed:', this.task);
  }
  onEditBtnClicked(id: number) {
    this.onEdit = true;
    this.editTaskId = id;
    this.task = this.taskList[+id];
  }
  onDelete(id: number) {
    const filteredArr = this.taskList.filter((_, index) => index !== id);
    this.taskList = filteredArr;
    this.task = '';
  }
}
