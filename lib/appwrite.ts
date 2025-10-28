import { Client, Account } from 'appwrite';

const client = new Client()
    .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT || 'https://fra.cloud.appwrite.io/v1')
    .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID || 'eris');

export const account = new Account(client);
export { client };

// Discord OAuth helper functions
export const loginWithDiscord = async () => {
    try {
        await account.createOAuth2Session(
            'discord',
            `${window.location.origin}/`,
            `${window.location.origin}/`
        );
    } catch (error) {
        console.error('Discord login error:', error);
        throw error;
    }
};

export const logout = async () => {
    try {
        await account.deleteSession('current');
    } catch (error) {
        console.error('Logout error:', error);
        throw error;
    }
};

export const getCurrentUser = async () => {
    try {
        return await account.get();
    } catch (error) {
        return null;
    }
};
