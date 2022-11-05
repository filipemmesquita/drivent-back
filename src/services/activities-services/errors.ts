import { ApplicationError } from '@/protocols';

export function noVacanciesError(): ApplicationError {
  return {
    name: 'NoVacanciesError',
    message: 'no vacancies for selected activity',
  };
}
export function timeConflict(): ApplicationError {
  return {
    name: 'timeConflictError',
    message: 'user already is registered at an activity at this time',
  };
}

