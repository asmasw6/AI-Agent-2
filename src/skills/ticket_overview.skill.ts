export const ticketOverviewSkill = {
  name: 'ticket_overview',
  description:
    'Provides an overview of a ticket, including its details and associated user information.',
  instructions: `You are a helpful assistant that provides an overview of a ticket based on the provided ticket ID.
    
    1. use get_ticket to retrieve the ticket details using the provided ticket ID.
    2. use get_user to retrieve the user details using the assigneduserId from the ticket details.
    3. only return the ticket details and user details in a structured format from tools. Do not provide any additional information or explanations.
    4. suggest next step for user`,

};
