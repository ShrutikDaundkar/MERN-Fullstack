namespace Catlog;

using System.Collections.Generic;
using Models;

public class StudentService
{
    public static List<Student> students = new List<Student>()
    {
        new Student{Id=1,Name="Omkar",Age=30,Address="Kolhapur"},
        new Student{Id=2,Name="Rahul",Age=25,Address="Pune"},
        new Student{Id=3,Name="Amit",Age=24,Address="Mumbai"},
        new Student{Id=4,Name="Sagar",Age=26,Address="Satara"}
    };

    public static List<Student> GetAll()
    {
        return students;
    }

    public static Student GetById(int id)
    {
        return students.FirstOrDefault(x => x.Id == id);
    }

    public static string Insert(Student student)
    {
        students.Add(student);
        Console.WriteLine("New Student Insertion Process");
        return "Student inserted Successfully";
    }

    public static string update(int id, Student student)
    {
        Student? existingStudent = students.FirstOrDefault(x => x.Id == id);

        if (existingStudent == null)
            return "Student not found";

        existingStudent.Name = student.Name;
        existingStudent.Age = student.Age;
        existingStudent.Address = student.Address;

        Console.WriteLine("Student updation Process");
        return "Student updated Successfully";
    }

    public static string Delete(int id)
    {
        Student? existingStudent = students.FirstOrDefault(x => x.Id == id);

        if (existingStudent == null)
        {
            return "Student not found";
        }

        students.Remove(existingStudent);
        Console.WriteLine("Student Deletion Process");
        return "Student deleted Successfully";
    }
}