import { EachMessagePayload, Kafka } from "kafkajs";

const kafka = new Kafka({
  clientId: "node-app",
  brokers: ["localhost:9092"],
});

const producer = kafka.producer();

const run = async () => {
  await producer.connect();
  await producer.send({
    topic: "quickstart-events",
    messages: [{ value: "Hello! Coming from producer" }],
  });
};

run().catch(() => console.log("error in running kafka client"));
