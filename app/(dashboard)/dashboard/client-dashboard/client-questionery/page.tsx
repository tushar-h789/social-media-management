"use client";

import React from 'react';
import ClientQuestioneryComponet from './_component/client-questionery';
import { useGetCurrentUserQuery } from '@/src/redux/features/user/user-auth';

const ClientQuestionerypage = () => {
    const { data: user } = useGetCurrentUserQuery(undefined);
    const userId = user?.data?.id;
    if (!userId) {
        return <div className="text-center text-gray-600 p-10">Loading...</div>;
    }
    console.log(userId);
    return (
        <div>
            <ClientQuestioneryComponet userId={userId} />
        </div>
    );
};

export default ClientQuestionerypage;