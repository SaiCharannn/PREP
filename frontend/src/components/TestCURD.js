import React, { useState, useEffect } from 'react';
import { courseAPI } from '../services/api';

const TestCRUD = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchCourses();
    }, []);

    const fetchCourses = async () => {
        try {
            setLoading(true);
            const response = await courseAPI.getCourses();
            setCourses(response.data.results || response.data);
            setMessage('Courses loaded successfully');
        } catch (err) {
            setMessage(`Error: ${err.message}`);
        } finally {
            setLoading(false);
        }
    };

    const createTestCourse = async () => {
        try {
            setLoading(true);
            const testData = {
                course_name: `Test Course ${Date.now()}`,
                course_short_name: 'TEST',
                course_category: 'Test',
                course_duration: 1,
                duration_unit: 'MONTH',
                course_fee: 1000,
                currency_code: 'INR',
                course_status: 'ACTIVE'
            };
            
            const response = await courseAPI.createCourse(testData);
            setMessage(`Course created: ${response.data.course_id}`);
            fetchCourses();
        } catch (err) {
            setMessage(`Create error: ${err.response?.data?.message || err.message}`);
        } finally {
            setLoading(false);
        }
    };

    const updateTestCourse = async (id) => {
        try {
            setLoading(true);
            const response = await courseAPI.updateCourse(id, {
                course_fee: 2000
            });
            setMessage(`Course updated: ${response.data.message}`);
            fetchCourses();
        } catch (err) {
            setMessage(`Update error: ${err.response?.data?.message || err.message}`);
        } finally {
            setLoading(false);
        }
    };

    const deleteTestCourse = async (id) => {
        try {
            setLoading(true);
            const response = await courseAPI.deleteCourse(id);
            setMessage(`Course deleted: ${response.data.message}`);
            fetchCourses();
        } catch (err) {
            setMessage(`Delete error: ${err.response?.data?.message || err.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Test CRUD Operations</h2>
            <button onClick={createTestCourse} disabled={loading}>
                Create Test Course
            </button>
            <button onClick={fetchCourses} disabled={loading} style={{ marginLeft: '10px' }}>
                Refresh List
            </button>
            <p>{message}</p>
            
            <h3>Courses ({courses.length})</h3>
            {loading && <p>Loading...</p>}
            <ul>
                {courses.map(course => (
                    <li key={course.id}>
                        {course.course_id} - {course.course_name} - {course.currency_code} {course.course_fee}
                        <button onClick={() => updateTestCourse(course.id)} style={{ marginLeft: '10px' }}>
                            Update Fee
                        </button>
                        <button onClick={() => deleteTestCourse(course.id)} style={{ marginLeft: '10px' }}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TestCRUD;