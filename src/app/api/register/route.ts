// app/api/auth/register/route.ts
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import prisma from "../../../lib/prisma";



export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, password, role,walletAddress } = body;

    console.log("Received data:", body);

    // Validate input
    if (!firstName || !lastName || !email || !password) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Validate password strength
    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters" },
        { status: 400 }
      );
    }

    // Validate role if provided
    const validRoles = ["CUSTOMER", "PHARMACY", "DELIVERYMAN"];
    if (role && !validRoles.includes(role)) {
      return NextResponse.json(
        { error: "Invalid user role" },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "Email already in use" },
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user with selected role or default to CUSTOMER
    const user = await prisma.user.create({
      data: {
        firstName,
        lastName,
        email,
        password: hashedPassword,
        role: role || "CUSTOMER", 
        walletAddress: walletAddress // Use provided role or default to CUSTOMER
      },
    });

    // Create the associated role-specific record if needed
    if (role === "PHARMACY") {
      await prisma.pharmacy.create({
        data: {
          userId: user.id,
          name: `${user.firstName} ${user.lastName}`,
          address: "",
          phone: "",
          
         

          // Add other supplier-specific fields here
        },
      });
    } else if (role === "DELIVERYMAN") {
      await prisma.deliveryman.create({
        data: {
          userId: user.id,
          name: `${user.firstName} ${user.lastName}`,
          address: "",
          phone: "",
          

          // Add other pharmacy-specific fields here
        },
      });
    } else {
      // Default to customer if no role specified
      await prisma.customer.create({
        data: {
          userId: user.id,
          name: `${user.firstName} ${user.lastName}`,
          address: "", 
          phone:""// Add default or empty address
          
          // Add other customer-specific fields here
        },
      });
    }

    // Return success without sensitive data
    return NextResponse.json({
      success: true,
      data: {
        id: user.id,
        email: user.email,
        name: `${user.firstName} ${user.lastName}`,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}