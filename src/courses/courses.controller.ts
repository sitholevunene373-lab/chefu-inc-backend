import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { CoursesService, Course } from './courses.service';
import { FirebaseAuthGuard } from '../auth/firebase-auth.guard';

@Controller('courses')
export class CoursesController {
  constructor(private coursesService: CoursesService) {}

  @Get()
  async getAllCourses() {
    const courses = await this.coursesService.getAllCourses();
    return {
      success: true,
      data: courses,
    };
  }

  @Get('search')
  async searchCourses(@Query('q') query: string) {
    const courses = await this.coursesService.searchCourses(query);
    return {
      success: true,
      data: courses,
    };
  }

  @Get('level/:level')
  async getCoursesByLevel(@Param('level') level: string) {
    const courses = await this.coursesService.getCoursesByLevel(level);
    return {
      success: true,
      data: courses,
    };
  }

  @Get('instructor/:instructor')
  async getCoursesByInstructor(@Param('instructor') instructor: string) {
    const courses = await this.coursesService.getCoursesByInstructor(instructor);
    return {
      success: true,
      data: courses,
    };
  }

  @Get(':id')
  async getCourseById(@Param('id') courseId: string) {
    const course = await this.coursesService.getCourseById(courseId);
    return {
      success: true,
      data: course,
    };
  }

  @Post()
  @UseGuards(FirebaseAuthGuard)
  async createCourse(@Body() courseData: Omit<Course, 'id'>) {
    const course = await this.coursesService.createCourse(courseData);
    return {
      success: true,
      data: course,
    };
  }

  @Put(':id')
  @UseGuards(FirebaseAuthGuard)
  async updateCourse(@Param('id') courseId: string, @Body() courseData: Partial<Course>) {
    const course = await this.coursesService.updateCourse(courseId, courseData);
    return {
      success: true,
      data: course,
    };
  }

  @Delete(':id')
  @UseGuards(FirebaseAuthGuard)
  async deleteCourse(@Param('id') courseId: string) {
    await this.coursesService.deleteCourse(courseId);
    return {
      success: true,
    };
  }
}
