import { EachMessagePayload, Kafka } from "kafkajs";

const kafka = new Kafka({
  clientId: "node-app",
  brokers: ["localhost:9092"],
});

const producer = kafka.producer();
const consumer = kafka.consumer({
  groupId: "quickstart-events",
});

const run = async () => {
  await producer.connect();
  await producer.send({
    topic: "quickstart-events",
    messages: [{ value: "Hello! Coming from producer" }],
  });

  await consumer.connect();
  await consumer.subscribe({ topic: "quickstart-events", fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }: EachMessagePayload) => {
      if (!message.value) {
        return;
      }
      console.log({
        partition,
        offset: message.offset,
        value: message.value.toString(),
      });
    },
  });
};

run().catch(() => console.log("error in running kafka client"));
