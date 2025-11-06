
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Download, Share2, Edit } from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { useEmergencyInfo } from "@/context/emergency-info-context";

export default function EmergencyQrPage() {
    const { user } = useAuth();
    const { emergencyInfo, setIsModalOpen } = useEmergencyInfo();
    
    const bloodGroupText = emergencyInfo.bloodGroup === 'Other' ? emergencyInfo.bloodGroupOther : emergencyInfo.bloodGroup;
    const allergiesText = emergencyInfo.allergies === 'Other' ? emergencyInfo.allergiesOther : emergencyInfo.allergies;
    const medicationsText = emergencyInfo.medications === 'Other' ? emergencyInfo.medicationsOther : emergencyInfo.medications;

    const hasData = bloodGroupText || allergiesText || medicationsText || emergencyInfo.emergencyContact;

    // Construct the data string for the QR code
    const emergencyData = `
Name: ${user?.name || 'N/A'}
Blood Group: ${bloodGroupText || 'N/A'}
Allergies: ${allergiesText || 'N/A'}
Medications: ${medicationsText || 'N/A'}
Emergency Contact: ${emergencyInfo.emergencyContact || 'N/A'}
    `.trim();

    // URL-encode the data
    const qrData = encodeURIComponent(emergencyData);
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${qrData}`;

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold font-headline">Emergency QR File</h1>
            <p className="text-muted-foreground">
                First responders can scan this QR code to instantly access your vital medical information.
            </p>

            <div className="grid md:grid-cols-3 gap-8">
                <Card className="md:col-span-2 md:order-2">
                    <CardHeader>
                        <div className="flex justify-between items-center">
                            <CardTitle className="font-headline">Your Emergency Information</CardTitle>
                            <Button variant="ghost" size="icon" onClick={() => setIsModalOpen(true)}>
                                <Edit className="h-4 w-4" />
                                <span className="sr-only">Edit</span>
                            </Button>
                        </div>
                        <CardDescription>This information will be shown when the QR code is scanned.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex flex-col">
                            <span className="text-sm font-medium text-muted-foreground">Blood Group</span>
                            <span className="font-semibold">{bloodGroupText || 'Not set'}</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm font-medium text-muted-foreground">Allergies</span>
                            <span className="font-semibold">{allergiesText || 'Not set'}</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm font-medium text-muted-foreground">Current Medications</span>
                            <span className="font-semibold">{medicationsText || 'Not set'}</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm font-medium text-muted-foreground">Emergency Contact</span>
                            <span className="font-semibold">{emergencyInfo.emergencyContact || 'Not set'}</span>
                        </div>
                    </CardContent>
                </Card>
                <Card className="md:col-span-1 md:order-1 flex flex-col items-center justify-center p-6">
                   {hasData ? (
                        <>
                        <div className="p-4 bg-white rounded-lg border shadow-md">
                            <Image
                                src={qrCodeUrl}
                                width={200}
                                height={200}
                                alt="Emergency QR Code"
                                data-ai-hint="qr code"
                            />
                        </div>
                        <p className="mt-4 text-sm text-center text-muted-foreground">Scan to view emergency file</p>
                        <div className="mt-6 flex flex-col gap-2 w-full">
                            <div className="flex gap-2 w-full">
                                <Button variant="outline" className="w-full"><Download className="mr-2 h-4 w-4"/> Download</Button>
                                <Button className="w-full"><Share2 className="mr-2 h-4 w-4"/> Share</Button>
                            </div>
                            <Button variant="link" className="text-sm" onClick={() => setIsModalOpen(true)}>
                                <Edit className="mr-2 h-4 w-4" /> Edit Info
                            </Button>
                        </div>
                        </>
                   ) : (
                    <div className="text-center p-4">
                        <h3 className="font-semibold">No Data Found</h3>
                        <p className="text-sm text-muted-foreground mt-2">Please fill in your emergency information to generate a QR code.</p>
                        <Button className="mt-4" onClick={() => setIsModalOpen(true)}>
                            <Edit className="mr-2 h-4 w-4" /> Add Info
                        </Button>
                    </div>
                   )}
                </Card>
            </div>
        </div>
    );
}
