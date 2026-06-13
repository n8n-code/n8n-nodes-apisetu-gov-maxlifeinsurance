import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { apIsDescription } from './resources/ap-is';

export class ApisetuGovMaxlifeinsurance implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Apisetu Gov Maxlifeinsurance',
                name: 'N8nDevApisetuGovMaxlifeinsurance',
                icon: { light: 'file:./apisetu-gov-maxlifeinsurance.svg', dark: 'file:./apisetu-gov-maxlifeinsurance.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Max Life Insurance policies issued after April 1, 2008, are available in DigiLocker.',
                defaults: { name: 'Apisetu Gov Maxlifeinsurance' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevApisetuGovMaxlifeinsuranceApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "AP Is",
					"value": "AP Is",
					"description": ""
				}
			],
			"default": ""
		},
		...apIsDescription
                ],
        };
}
