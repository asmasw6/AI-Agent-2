export const getUserTool = {
    type: 'function' as const,
    name: 'get_user',
    description: 'Get user information by user ID',
    strict: true,
    parameters: {
        type: 'object' as const,
        properties: {
            user_id: {
                type: 'integer' ,
                description: 'The ID of the user',
            },
        },
        required: ['user_id'],
        additionalProperties: false,
    },
};