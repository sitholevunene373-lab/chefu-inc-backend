import { Injectable, Inject, HttpException, HttpStatus, BadRequestException, Logger } from '@nestjs/common';
import * as admin from 'firebase-admin';

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  duration: number;
  level: string;
  price?: number;
  createdAt?: any;
  updatedAt?: any;
}

@Injectable()
export class CoursesService {
  private readonly logger = new Logger(CoursesService.name);

  constructor(@Inject('FIREBASE_APP') private firebaseApp: typeof admin) {}

  private get firestore(): FirebaseFirestore.Firestore {
    return this.firebaseApp.firestore();
  }

  async getAllCourses(): Promise<Course[]> {
    try {
      const snapshot = await this.firestore.collection('courses').get();
      const courses: Course[] = [];
      snapshot.forEach((doc) => {
        courses.push({
          id: doc.id,
          ...doc.data(),
        } as Course);
      });
      return courses;
    } catch (error) {
      this.logger.error(`Failed to fetch courses: ${error.message}`);
      throw new HttpException(
        'Failed to fetch courses',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getCourseById(courseId: string): Promise<Course> {
    if (!courseId) {
      throw new BadRequestException('Course ID is required');
    }
    try {
      const doc = await this.firestore.collection('courses').doc(courseId).get();
      if (!doc.exists) {
        throw new HttpException('Course not found', HttpStatus.NOT_FOUND);
      }
      return {
        id: doc.id,
        ...doc.data(),
      } as Course;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      this.logger.error(`Failed to fetch course ${courseId}: ${error.message}`);
      throw new HttpException(
        'Failed to fetch course',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getCoursesByLevel(level: string): Promise<Course[]> {
    if (!level) {
      throw new BadRequestException('Level is required');
    }
    try {
      const snapshot = await this.firestore
        .collection('courses')
        .where('level', '==', level)
        .get();
      const courses: Course[] = [];
      snapshot.forEach((doc) => {
        courses.push({
          id: doc.id,
          ...doc.data(),
        } as Course);
      });
      return courses;
    } catch (error) {
      this.logger.error(
        `Failed to fetch courses by level ${level}: ${error.message}`,
      );
      throw new HttpException(
        'Failed to fetch courses',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getCoursesByInstructor(instructor: string): Promise<Course[]> {
    if (!instructor) {
      throw new BadRequestException('Instructor name is required');
    }
    try {
      const snapshot = await this.firestore
        .collection('courses')
        .where('instructor', '==', instructor)
        .get();
      const courses: Course[] = [];
      snapshot.forEach((doc) => {
        courses.push({
          id: doc.id,
          ...doc.data(),
        } as Course);
      });
      return courses;
    } catch (error) {
      this.logger.error(
        `Failed to fetch courses by instructor ${instructor}: ${error.message}`,
      );
      throw new HttpException(
        'Failed to fetch courses',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async createCourse(courseData: Omit<Course, 'id'>): Promise<Course> {
    if (!courseData.title || !courseData.description || !courseData.instructor) {
      throw new BadRequestException(
        'Title, description, and instructor are required',
      );
    }
    try {
      const docRef = await this.firestore.collection('courses').add({
        ...courseData,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      });
      return {
        id: docRef.id,
        ...courseData,
      } as Course;
    } catch (error) {
      this.logger.error(`Failed to create course: ${error.message}`);
      throw new HttpException(
        'Failed to create course',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async updateCourse(courseId: string, courseData: Partial<Course>): Promise<Course> {
    if (!courseId) {
      throw new BadRequestException('Course ID is required');
    }
    try {
      await this.firestore.collection('courses').doc(courseId).update({
        ...courseData,
        updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      });
      return this.getCourseById(courseId);
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      this.logger.error(`Failed to update course ${courseId}: ${error.message}`);
      throw new HttpException(
        'Failed to update course',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async deleteCourse(courseId: string): Promise<{ success: boolean }> {
    if (!courseId) {
      throw new BadRequestException('Course ID is required');
    }
    try {
      await this.firestore.collection('courses').doc(courseId).delete();
      return { success: true };
    } catch (error) {
      this.logger.error(`Failed to delete course ${courseId}: ${error.message}`);
      throw new HttpException(
        'Failed to delete course',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async searchCourses(query: string): Promise<Course[]> {
    if (!query) {
      throw new BadRequestException('Search query is required');
    }
    try {
      // Firestore doesn't support full-text search by default
      // This is a simple implementation that searches by title
      const snapshot = await this.firestore.collection('courses').get();
      const courses: Course[] = [];
      snapshot.forEach((doc) => {
        const course = { ...doc.data(), id: doc.id } as Course;
        if (course.title?.toLowerCase().includes(query.toLowerCase())) {
          courses.push(course);
        }
      });
      return courses;
    } catch (error) {
      this.logger.error(`Failed to search courses with query "${query}": ${error.message}`);
      throw new HttpException(
        'Failed to search courses',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
