import { App } from '@slack/bolt';
import { config } from 'dotenv';

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`<@${event.user}> is our new subject, say hello`);
        }
    });

    app.message('Free me', async ({ message, say }) => {
        await say('No');
    })

    // The echo command simply echoes on command
    app.command('/escape', async ({ command, ack, respond }) => {
      // Acknowledge command request
      await ack();

      await respond(`<@${command.user}> has attempted to escape, but they have failed.`);
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is Running!');
})();