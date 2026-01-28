"use client";
import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

// Message type definition
type Message = {
  role: "assistant" | "user";
  content: string;
};

// Card type definition
type Card = {
  id: number;
  name: string;
  designation: string;
  content: string;
  gradient: string;
};

// Reusable components
const GradientTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-4xl font-bold mb-4">{children}</h2>
);

const SectionWrapper = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-[#F9FAFB] rounded-[18px] p-4 border border-[#E1E1E1] shadow-[0px_37px_10px_0px_rgba(0,0,0,0.00),_0px_24px_10px_0px_rgba(0,0,0,0.01),_0px_13px_8px_0px_rgba(0,0,0,0.02),_0px_6px_6px_0px_rgba(0,0,0,0.03),_0px_1px_3px_0px_rgba(0,0,0,0.04)]">
    {children}
  </div>
);

const ContentBox = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={cn(
      "space-y-4 rounded-xl p-4 border border-[#E1E1E1] bg-white h-[320px]",
      className
    )}
  >
    {children}
  </div>
);

const SectionTitle = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => (
  <>
    <motion.h3
      whileHover={{ scale: 1.05 }}
      className="text-xl font-bold mt-6 mb-2"
    >
      {title}
    </motion.h3>
    <motion.p
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      className="text-gray-500 text-sm leading-relaxed"
    >
      {description}
    </motion.p>
  </>
);

// Chat Section Component
const ChatSection = () => {
  const messages: Message[] = [
    {
      role: "user",
      content: "How much can we afford for a holiday in August?",
    },
    {
      role: "assistant",
      content:
        "Based on your current savings rate and upcoming bills, you can comfortably budget £2,000 for your August holiday. I've created a savings goal to help you reach this!",
    },
    {
      role: "user",
      content: "Perfect, thank you!",
    },
  ];

  return (
    <SectionWrapper>
      <ContentBox>
        <div className="space-y-4">
          {messages.map((message, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className={`flex ${
                message.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <motion.div
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0px 10px 20px -5px rgba(0,0,0,0.2)",
                }}
                transition={{ type: "spring", stiffness: 400 }}
                className={`max-w-[80%] text-sm p-2 ${
                  message.role === "user"
                    ? "rounded-[10px_0px_10px_10px] border border-[#E3E3E3] bg-gradient-to-br from-[#FFA756] to-[#EE602C] text-white shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.10),_0px_4px_6px_-4px_rgba(0,0,0,0.10)]"
                    : "rounded-[0px_10px_10px_10px] border border-[#E3E3E3] bg-white shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.10),_0px_4px_6px_-4px_rgba(0,0,0,0.10)]"
                }`}
              >
                {message.content}
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="border border-gray-200 rounded-full p-3.5 flex items-center gap-3"
        >
          <input
            type="text"
            placeholder="Write a message"
            className="flex-1 outline-none text-sm bg-white placeholder-gray-400"
          />
          <div className="flex items-center gap-3 text-gray-400">
            <motion.button
              whileHover={{ scale: 1.2, rotate: 15 }}
              className="hover:text-gray-600 transition-colors"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" />
              </svg>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.2, x: 5 }}
              className="hover:text-gray-600 transition-colors"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
            </motion.button>
          </div>
        </motion.div>
      </ContentBox>

      <SectionTitle
        title="Ask Anything About Your Money"
        description="Get instant, personalized financial advice in plain English. No jargon, just clear answers to help your family make better money decisions."
      />
    </SectionWrapper>
  );
};

// Payment Section Component
const PaymentSection = () => {
  const [cards, setCards] = useState<Card[]>([
    {
      id: 1,
      name: "Credit Card",
      designation: "Visa",
      content: "**** **** **** 2834",
      gradient: "from-[#FF7757] to-[#FF5C38]",
    },
    {
      id: 2,
      name: "PayPal",
      designation: "Connected",
      content: "john.doe@email.com",
      gradient: "from-[#00457C] to-[#0079C1]",
    },
    {
      id: 3,
      name: "Apple Pay",
      designation: "Connected",
      content: "Connected to iPhone",
      gradient: "from-[#000000] to-[#262626]",
    },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCards((prevCards) => {
        const newArray = [...prevCards];
        newArray.unshift(newArray.pop()!);
        return newArray;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <SectionWrapper>
      <ContentBox>
        <div className="mb-8 text-center">
          <h2 className="text-[32px] font-bold bg-clip-text text-transparent bg-gradient-to-b from-[#333333] via-[#5E5E5E] to-[#000000]">
            £12,450
          </h2>
          <p className="text-gray-500 text-sm">Total Family Balance</p>
        </div>

        <div className="relative h-48">
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              className={`absolute w-full h-[180px] rounded-[20px] p-6 text-white bg-gradient-to-br ${card.gradient}`}
              style={{
                transformOrigin: "top center",
              }}
              animate={{
                top: index * -10,
                scale: 1 - index * 0.06,
                zIndex: cards.length - index,
              }}
            >
              <div className="flex justify-between items-center relative z-10">
                <div className="w-12 h-8 bg-gradient-to-r from-yellow-100 to-yellow-50 rounded-md"></div>
                <div className="flex space-x-2">
                  <div className="w-8 h-8 bg-white/20 rounded-full"></div>
                  <div className="w-8 h-8 bg-white/20 rounded-full"></div>
                </div>
              </div>
              <div className="mt-6 relative z-10">
                <p className="tracking-[0.2em] text-lg font-medium">
                  {card.content}
                </p>
                <div className="flex items-center gap-2 mt-3">
                  <p className="text-sm opacity-90">{card.name}</p>
                  <span className="text-sm opacity-75">•</span>
                  <p className="text-sm opacity-90">{card.designation}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </ContentBox>

      <SectionTitle
        title="All Your Accounts Connected"
        description="Link all family bank accounts, credit cards, and savings in one secure place. See your complete financial picture at a glance."
      />
    </SectionWrapper>
  );
};

// Team Section Component
const TeamSection = () => {
  return (
    <SectionWrapper>
      <ContentBox>
        <div className="flex items-center justify-between mb-6">
          <button className="text-[#FF7757] hover:text-[#ff6640] transition-colors font-medium">
            + Add Goal
          </button>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600 font-medium">Family Goals</span>
          </div>
        </div>
        <div className="h-52 relative">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="rounded-[10px] absolute inset-0 border border-dashed border-[rgba(252,152,78,0.59)] bg-[rgba(252,152,78,0.06)] p-5"
          />
          <motion.div
            whileHover={{ rotate: 9 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="rounded-[16px] absolute inset-0 border-[0.7px] border-[#E0E0E0] bg-white shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.10),_0px_4px_6px_-4px_rgba(0,0,0,0.10)] p-5"
          >
            <div>
              <span className="bg-gradient-to-b from-[#FFA756] to-[#EE602C] text-white px-3 py-1 rounded text-sm font-medium">
                Active
              </span>
              <h4 className="text-sm font-semibold mt-3 mb-1">House Deposit Savings</h4>
              <p className="text-gray-500 text-xs">
                Save £15,000 for house deposit by December 2025. Currently at 30% of target.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mt-5">
              <div className="flex items-center gap-2">
                <div className="w-full bg-gray-200 rounded-full h-2 max-w-[120px]">
                  <div className="bg-gradient-to-r from-[#FFA756] to-[#EE602C] h-2 rounded-full" style={{ width: '30%' }}></div>
                </div>
                <span className="text-xs text-gray-600 font-medium">30%</span>
              </div>
              <div className="flex items-center gap-4 text-gray-400 text-sm mt-2">
                <span className="flex items-center gap-1.5 text-xs">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                  </svg>
                  £4,500 saved
                </span>
                <span className="flex items-center gap-1.5 text-xs">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                  </svg>
                  £10,500 to go
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </ContentBox>

      <SectionTitle
        title="Shared Family Goals"
        description="Create and track savings goals together. Watch your progress in real-time as your family works toward shared dreams."
      />
    </SectionWrapper>
  );
};

// Main Features3 component
const Features3 = () => {
  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <GradientTitle>
            Financial Advice That <span className="text-[#FF7757]">Speaks Your Language</span>
          </GradientTitle>
          <p className="text-gray-600">
            Ask questions in plain English and get personalized answers without financial jargon.
            Envis makes money management accessible to everyone in your family.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ChatSection />
          <PaymentSection />
          <TeamSection />
        </div>
      </div>
    </section>
  );
};

export default Features3;
