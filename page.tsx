import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto space-y-10">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold">Christian Ochea</h1>
          <p className="text-lg text-gray-600">Social Media Manager | IT Support | Content Creator</p>
        </motion.div>

        <Card className="rounded-2xl shadow">
          <CardContent className="p-6">
            <h2 className="text-2xl font-semibold mb-2">About Me</h2>
            <p className="text-gray-700">
              BS Industrial Technology graduate with experience in IT support, SAP, and data management.
              Transitioning into social media management using Canva and CapCut.
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow">
          <CardContent className="p-6">
            <h2 className="text-2xl font-semibold mb-4">Skills</h2>
            <ul className="grid grid-cols-2 gap-2 text-gray-700">
              <li>Canva</li>
              <li>CapCut</li>
              <li>Content Creation</li>
              <li>Data Management</li>
              <li>SAP Basics</li>
              <li>QA Testing</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow border-dashed border-2">
          <CardContent className="p-6">
            <h2 className="text-2xl font-semibold mb-2">Portfolio</h2>
            <p>Add your work here (Canva links, posts, etc.)</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow">
          <CardContent className="p-6">
            <h2 className="text-2xl font-semibold mb-2">Contact</h2>
            <p>Email: christianochea3@gmail.com</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
