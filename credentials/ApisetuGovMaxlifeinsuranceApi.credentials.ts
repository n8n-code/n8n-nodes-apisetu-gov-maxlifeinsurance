import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovMaxlifeinsuranceApi implements ICredentialType {
        name = 'N8nDevApisetuGovMaxlifeinsuranceApi';

        displayName = 'Apisetu Gov Maxlifeinsurance API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovMaxlifeinsurance/apisetu-gov-maxlifeinsurance.svg', dark: 'file:../nodes/ApisetuGovMaxlifeinsurance/apisetu-gov-maxlifeinsurance.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/maxlifeinsurance/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/maxlifeinsurance/v3',
                        description: 'The base URL of your Apisetu Gov Maxlifeinsurance API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
