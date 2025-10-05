


// place ordfer cod : /api/order/cod
import User from "../models/user.js"
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import mongoose from "mongoose";
import Stripe from "stripe";
import dotenv from "dotenv";
export const placeOrderCOD = async (req,res)=>
{
    try{
        const {userId,items,address}=req.body;
        if(!address || items.length ===0){
            return res.json({success:false,message :"Invalid data"})       
        }
        let amount = await items.reduce(async(acc,item)=>{
            const product = await Product.findById(item.product);
            return (await acc) + product.offerPrice  * item.quantity;
        },0)

        // Add tax charges 2%

        amount +=Math.floor(amount*0.02)

        await Order.create({
            userId,
            items,
            amount,
            address,
            paymentType:"COD"
        });

        return res.json({success:true,message : "Order Placed Successfully"})

    }catch(error){
        return res.json({success:false, message : error.message})
    }
}


// place order stripe :/api/order/stripe
export const placeOrderStripe = async (req,res)=>
{
    try{
        const {userId,items,address}=req.body;

        const {origin} = req.headers;

        if(!address || items.length ===0){
            return res.json({success:false,message :"Invalid data"})       
        }
        
        let productData=[];
        
        let amount = await items.reduce(async(acc,item)=>{
            const product = await Product.findById(item.product);
            productData.push({
              name: product.name,
                price: product.offerPrice,
                quantity: item.quantity
            });
            return (await acc) + product.offerPrice  * item.quantity;
        },0)

        // Add tax charges 2%

        amount +=Math.floor(amount*0.02)

        const order = await Order.create({
            userId,
            items,
            amount,
            address,
            paymentType:"Online"
        });

        // stripe payment gateway initialization

        const stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY);


        // create line for stripes

        const line_items = productData.map((item) => {
          return {
            price_data:{
              currency: "usd",
              product_data: {
                name: item.name,
              },
              unit_amount: (item.price * 0.02)*100, // Convert to cents
            },
            quantity:item.quantity,
          }
        })

        const session = await stripeInstance.checkout.sessions.create({
          line_items,
          mode: "payment",
          success_url:`${origin}/loader?next=my-orders`,
          cancel_url:`${origin}/cart`,
          metadata: {
            orderId: order._id.toString(),
            userId
          },
        })

        return res.json({success:true,url: session.url})

    }catch(error){
        return res.json({success:false, message : error.message})
    }
}
// stripe webhook to verify payment  Action : /stripe

export const stripeWebhooks = async (req,res)=>{
  //stripe gateway initialize
   const stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY);
   const sig = req.headers["stripe-signature"];
   let event;

   try{
    event=stripeInstance.webhooks.constructEvent(
      requestAnimationFrame.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    )

   }catch(error){
    Response.status(400).send(`webhook Error : ${error.message} `)
   }

   // handle event
   switch(event.type){
    case "payment_intent.succeeded":{
      const paymentIntent = event.data.object;
      const paymentIntentId = paymentIntent.id;

      // getting session metadata

      const session = await stripeInstance.checkout.session.list({
        payment_intent: paymentIntentId
      })

      const {orderId , userId} = session.data[0].metadata;

      // mark payment as paid

      await Order.findByIdAndUpdate(orderId,{isPaid:true})
      // clear user cart

      await User.findByIdAndUpdate(userId,{cartItems:{}});
      break;
    }
    case "payment_intent.payment_failed":{
      const paymentIntent = event.data.object;
      const paymentIntentId = paymentIntent.id;

      // getting session metadata

      const session = await stripeInstance.checkout.session.list({
        payment_intent: paymentIntentId
      })

      const {orderId } = session.data[0].metadata;
      await Order.findOneAndDelete(orderId)

      break;
    }
    default:
      console.error(`unhandeled event type ${event.type}`)
      break;
   }
   Response.json({resived:true})
}


// Get Orders by userId : /api/order/user

export const getUserOrders = async (req,res)=>{
  try{
   const userId = req.userId;

    const orders = await Order.find({
        userId
    }).populate("items.product address").sort({createdAt : -1})
    res.json({success:true,orders})
  }catch (error){
    res.json({success:false,message:error.message})
  } 
}

// Get ALl Orders for seller and admin : /api/order/seller
export const getAllOrders = async (req,res)=>{
  try{
    
    const orders = await Order.find({
       
        $or: [{paymentType:"COD"},{isPaid:true}]
    }).populate("items.product address").sort({createdAt : -1})
    res.json({success:true,orders})
  }catch (error){
    res.json({succes:false,message:error.message})
  } 
}

