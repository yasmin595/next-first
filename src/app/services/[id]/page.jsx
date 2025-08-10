import React from 'react';

const ServiceDetailsPage = ({params}) => {
    const id = params.id;
    return (
        <div>
            <h1>ServicesDetailsPage</h1>
            <p>ID:{id}</p>
        </div>
    );
};

export default ServiceDetailsPage;