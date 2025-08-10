import React from 'react';

const DashboardLayout = ({children}) => {
    return (
        <div>
            <div className='grid grid-cols-12'>
                {/* sidebar */}
       
 <div className='col-span-3'> 
    <ul>
        <li>UserList</li>
    </ul>
 </div>
 {/* DashboardContent */}
 <div className='col-span-9'>{children}</div>

            </div>
           
           
            
            
        </div>
        
    );
};

export default DashboardLayout;