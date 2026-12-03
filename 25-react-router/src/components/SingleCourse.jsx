import courses from "../data/courses";
import {useLocation, useNavigate, useParams} from 'react-router-dom';
import {useEffect, useState} from "react";
import NotFound from "./NotFound";

const SingleCourse = () => {
    const params = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const course = courses.find(course => course.slug === params.slug);

    useEffect(() => { if (!course) {
        navigate("/courses/");
    }}, [course,navigate]);

    // if (!course) {
    //     return <NotFound />;
    // }

    return (
        <>
            <h1>Single Course</h1>
            <h2>{course?.title}</h2>
        </>
    )
}

export default SingleCourse;

