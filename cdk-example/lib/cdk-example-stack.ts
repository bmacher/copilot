import * as cdk from 'aws-cdk-lib';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as lambdaEventSources from 'aws-cdk-lib/aws-lambda-event-sources';
import { NodejsFunction } from 'aws-cdk-lib/aws-lambda-nodejs';
import * as sqs from 'aws-cdk-lib/aws-sqs';
import * as ssm from 'aws-cdk-lib/aws-ssm';
import { Construct } from 'constructs';
import * as path from 'path';

export class CdkExampleStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // SSM Parameter für Begrüßungsformel
    const greetingParameter = new ssm.StringParameter(this, 'GreetingParameter', {
      parameterName: '/cdk-example/greeting',
      stringValue: 'Hallo',
      description: 'Begrüßungsformel für die Lambda-Funktion',
      tier: ssm.ParameterTier.STANDARD,
    });

    // Dead Letter Queue für fehlerhafte Nachrichten
    const deadLetterQueue = new sqs.Queue(this, 'GreetingDLQ', {
      queueName: 'GreetingDLQ',
      retentionPeriod: cdk.Duration.days(14),
    });

    // SQS Queue für Namen-Nachrichten
    const queue = new sqs.Queue(this, 'GreetingQueue', {
      queueName: 'GreetingQueue',
      visibilityTimeout: cdk.Duration.seconds(30),
      deadLetterQueue: {
        queue: deadLetterQueue,
        maxReceiveCount: 3,
      },
    });

    // Lambda-Funktion für Begrüßungsverarbeitung
    const greetingFunction = new NodejsFunction(this, 'GreetingFunction', {
      runtime: lambda.Runtime.NODEJS_20_X,
      handler: 'handler',
      entry: path.join(__dirname, 'lambda', 'greeting.ts'),
      environment: {
        GREETING_PARAMETER_NAME: greetingParameter.parameterName,
      },
      timeout: cdk.Duration.seconds(30),
    });

    // Lambda-Funktion Berechtigung zum Lesen des SSM Parameters gewähren
    greetingParameter.grantRead(greetingFunction);

    // SQS Queue als Event Source für Lambda konfigurieren
    greetingFunction.addEventSource(
      new lambdaEventSources.SqsEventSource(queue, {
        batchSize: 1, // Einzelne Verarbeitung für klare Logs
      })
    );

    // CloudWatch Logs Berechtigungen werden automatisch von CDK eingerichtet
    // SQS Berechtigungen (Lesen/Löschen) werden automatisch durch addEventSource gewährt
  }
}
