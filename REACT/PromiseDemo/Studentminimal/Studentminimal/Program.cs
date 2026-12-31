using Catlog;
using Models;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactPolicy", policy =>
    {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

app.UseCors("ReactPolicy");

app.MapGet("/", () => "Hello World!");

app.MapGet("/api/Student", () =>
{
    return StudentService.GetAll();
});

app.MapGet("/api/Student/{id}", (int id) =>
{
    return StudentService.GetById(id);
});

app.MapPost("/api/Student", (Student student) =>
{
    return StudentService.Insert(student);
});

app.MapPut("/api/Student/{id}", (int id, Student student) =>
{
    return StudentService.update(id, student);
});

app.MapDelete("/api/Student/{id}", (int id) =>
{
    return StudentService.Delete(id);
});

app.Run();