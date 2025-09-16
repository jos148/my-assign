"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent } from "@radix-ui/react-tabs";
import Image from "next/image";

export default function Generate() {
  return (
    <div>
      <div className="flex items-center justify-between space-y-2 mt-2">
        <h4 className="text-xl font-bold tracking-tight">Generate</h4>
      </div>
      <Tabs defaultValue="tab1" className="w-full">
        <TabsContent value="tab1" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <div className="flex gap-2">
                <Image
                  src="./img/image.svg"
                  alt="image"
                  width={70}
                  height={70}
                />
                <CardContent>
                  <CardTitle className="text-lg font-semibold">Image</CardTitle>
                  <p>
                    You can upload any image here, and I can help you add text
                    to it.
                  </p>
                </CardContent>
                <Button variant="outline">open</Button>
              </div>
            </Card>
            <Card>
              <div className="flex gap-2">
                <Image
                  src="./img/video.svg"
                  alt="video"
                  width={70}
                  height={70}
                />
                <CardContent>
                  <CardTitle className="text-lg font-semibold">Video</CardTitle>
                  <p>
                    You can upload any video here, and I can help you add text
                    to it.
                  </p>
                </CardContent>
                <Button variant="outline">open</Button>
              </div>
            </Card>
            <Card>
              <div className="flex gap-2">
                <Image src="./img/atom.svg" alt="atom" width={70} height={70} />
                <CardContent>
                  <CardTitle className="text-lg font-semibold">Atom</CardTitle>
                  <p>
                    You can upload any 3D model here, and I can help you add
                    text to it.
                  </p>
                </CardContent>
                <Button variant="outline">open</Button>
              </div>
            </Card>
            <Card>
              <div className="flex gap-2">
                <Image src="./img/edit.svg" alt="edit" width={70} height={70} />
                <CardContent>
                  <CardTitle className="text-lg font-semibold">Edit</CardTitle>
                  <p>
                    You can upload any document here, and I can help you edit
                    it.
                  </p>
                </CardContent>
                <Button variant="outline">open</Button>
              </div>
            </Card>
            <Card>
              <div className="flex gap-2">
                <Image
                  src="./img/file.svg"
                  alt="file"
                  width={70}
                  height={70}
                />
                <CardContent>
                  <CardTitle className="text-lg font-semibold">File</CardTitle>
                  <p>
                    You can upload any audio file here, and I can help you add
                    text to it.
                  </p>
                </CardContent>
                <Button variant="outline">open</Button>
              </div>
            </Card>
            <Card>
              <div className="flex gap-2">
                <Image
                  src="./img/film.svg"
                  alt="film"
                  width={70}
                  height={70}
                />
                <CardContent>
                  <CardTitle className="text-lg font-semibold">Film</CardTitle>
                  <p>
                    You can upload any film here, and I can help you add
                    text to it.
                  </p>
                </CardContent>
                <Button variant="outline">open</Button>
              </div>
            </Card>
            <Card>
              <div className="flex gap-2">
                <Image
                  src="./img/avatar.svg"
                  alt="avatar"
                  width={70}
                  height={70}
                />
                <CardContent>
                  <CardTitle className="text-lg font-semibold">Avatar</CardTitle>
                  <p>
                    You can upload any avatar image here, and I can help you add
                    text to it.
                  </p>
                </CardContent>
                <Button variant="outline">open</Button>
              </div>
            </Card>
            <Card>
              <div className="flex gap-2">
                <Image
                  src="./img/chat.svg"
                  alt="chat"
                  width={70}
                  height={70}
                />
                <CardContent>
                  <CardTitle className="text-lg font-semibold">Chat</CardTitle>
                  <p>
                    You can upload any chat image here, and I can help you add
                    text to it.
                  </p>
                </CardContent>
                <Button variant="outline">open</Button>
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
