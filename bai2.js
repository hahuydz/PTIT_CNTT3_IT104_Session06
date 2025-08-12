"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Abstract class Job
class Job {
    type;
    constructor(type) {
        this.type = type;
    }
    printType() {
        console.log(`Loại công việc: ${this.type}`);
    }
}
// Lớp ParttimeJob
class ParttimeJob extends Job {
    workingHour;
    constructor(workingHour) {
        super("Part-time");
        this.workingHour = workingHour;
    }
    calculateSalary() {
        return 30000 * this.workingHour;
    }
}
// Lớp FulltimeJob
class FulltimeJob extends Job {
    constructor() {
        super("Full-time");
    }
    calculateSalary() {
        return 10000000;
    }
}
// --- Test ---
let job1 = new FulltimeJob();
let job2 = new ParttimeJob(120);
job1.printType();
console.log(`Lương: ${job1.calculateSalary().toLocaleString()} VND\n`);
job2.printType();
console.log(`Lương: ${job2.calculateSalary().toLocaleString()} VND`);
//# sourceMappingURL=bai2.js.map