import { ApplicationError } from '@/protocols';

export function duplicatedUserIdError(): ApplicationError {
  return {
    name: 'DuplicatedUserIdError',
    message: 'This User already has a reservation',
  };
}
export function invalidTicketModality():ApplicationError {
  return{
    name: 'InvalidTicketModality',
    message:'This Ticket Modality is invalid'
  }
}

export function invalidHostingModality():ApplicationError {
  return{
    name: 'InvalidHostingModality',
    message:'This Hosting Modality is invalid'
  }
}

export function invalidTotalPrice():ApplicationError{
  return{
    name: 'InvalidTotalPrice',
    message: 'The Total Price is different than expected'
  }
}