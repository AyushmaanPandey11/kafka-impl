import { Kafka } from "kafkajs";

const kafka = new Kafka({
  clientId: "quickstart-events",
  brokers: ["localhost:9092"],
});

const producer = kafka.producer();

async function main() {
  await producer.connect();
  await producer.send({
    topic: "payment-done",
    messages: [
      {
        value: "hi there",
        key: "user1", // here is the key, it will be assiged to only one consumer
      },
    ],
  });
}

main();
