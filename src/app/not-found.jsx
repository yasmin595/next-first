import Link from 'next/link';
import React from 'react';

const NotFoundPage = () => {
    return (
        <div>
            <p className='font-bold text-3xl'>Not Found 404</p>
            <Link href="/">Go Back to Home</Link>
        </div>
    );
};

export default NotFoundPage;