export const environment = {
    cognito: {
        production: false,
          userPoolId: 'us-east-2_XXXXXXXXX', // Reemplazar con tu User Pool ID de AWS Cognito
          userPoolWebClientId: 'XXXXXXXXXXXXXXXXXXXXXXXXXX', // Reemplazar con tu Client ID de AWS Cognito
        },
  
        apiAws: {
          api: 'https://xxxxxxxxxx.execute-api.us-east-1.amazonaws.com' // Reemplazar con tu API Gateway URL
                },
};
