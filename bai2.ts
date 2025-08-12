// Abstract class Job
abstract class Job {
    constructor(protected type: string) {}

    printType(): void {
        console.log(`Loại công việc: ${this.type}`);
    }

    abstract calculateSalary(): number;
}

// Lớp ParttimeJob
class ParttimeJob extends Job {
    constructor(private workingHour: number) {
        super("Part-time");
    }

    calculateSalary(): number {
        return 30000 * this.workingHour;
    }
}

// Lớp FulltimeJob
class FulltimeJob extends Job {
    constructor() {
        super("Full-time");
    }

    calculateSalary(): number {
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
