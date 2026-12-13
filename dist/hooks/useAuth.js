import { useMutation } from 'react-query';
import { AuthService } from '../services';
export const useAuthLogin = () => useMutation(({ login, password }) => AuthService.login({
    login,
    password,
}));
