
export class Student {
    constructor(id, name, email, marks) {
        this.id = id.trim();
        this.name = name.trim();
        this.email = email.trim();
        this.marks = Number(marks);
    }
}

