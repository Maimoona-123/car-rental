import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { assets } from '../../assets/assets'

const Checkout = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const { car, pickupDate, dropoffDate, totalDays } = location.state || {}

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        zipCode: '',
        cardNumber: '',
        cardExpiry: '',
        cardCVC: '',
        termsAccepted: false
    })

    const [loading, setLoading] = useState(false)
    const [paymentMethod, setPaymentMethod] = useState('card')

    const currency = import.meta.env.VITE_CURRENCY || '$'
    const totalPrice = car?.pricePerDay * totalDays || 0

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        
        if (!formData.termsAccepted) {
            alert('Please accept terms and conditions')
            return
        }

        setLoading(true)
        try {
            // Add your backend API call here
            console.log('Booking Data:', {
                ...formData,
                carId: car._id,
                pickupDate,
                dropoffDate,
                totalDays,
                totalPrice,
                paymentMethod
            })

            // Simulate API call
            setTimeout(() => {
                alert('Booking completed successfully!')
                navigate('/my-bookings')
            }, 2000)
        } catch (error) {
            console.error('Error:', error)
            alert('Something went wrong. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    if (!car) {
        return (
            <div className='min-h-screen flex items-center justify-center'>
                <div className='text-center'>
                    <p className='text-gray-500 mb-4'>No booking information found</p>
                    <button
                        onClick={() => navigate('/cars')}
                        className='bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-dull transition'
                    >
                        Back to Cars
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className='min-h-screen bg-gray-50 py-8'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                {/* Header */}
                <div className='mb-8'>
                    <button
                        onClick={() => navigate(-1)}
                        className='flex items-center gap-2 text-primary hover:text-primary-dull mb-6'
                    >
                        <span className='text-xl'>←</span>
                        <span>Back</span>
                    </button>
                    <h1 className='text-3xl font-bold text-gray-900'>Checkout</h1>
                    <p className='text-gray-600 mt-2'>Complete your car rental booking</p>
                </div>

                <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
                    {/* Main Form */}
                    <div className='lg:col-span-2'>
                        <form onSubmit={handleSubmit} className='space-y-6'>
                            {/* Personal Information */}
                            <div className='bg-white rounded-lg shadow-sm p-6'>
                                <h2 className='text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2'>
                                    <span className='w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm'>1</span>
                                    Personal Information
                                </h2>

                                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                                    <div>
                                        <label className='block text-sm font-medium text-gray-700 mb-1'>
                                            First Name
                                        </label>
                                        <input
                                            type='text'
                                            name='firstName'
                                            value={formData.firstName}
                                            onChange={handleInputChange}
                                            required
                                            className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition'
                                            placeholder='John'
                                        />
                                    </div>
                                    <div>
                                        <label className='block text-sm font-medium text-gray-700 mb-1'>
                                            Last Name
                                        </label>
                                        <input
                                            type='text'
                                            name='lastName'
                                            value={formData.lastName}
                                            onChange={handleInputChange}
                                            required
                                            className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition'
                                            placeholder='Doe'
                                        />
                                    </div>
                                </div>

                                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4'>
                                    <div>
                                        <label className='block text-sm font-medium text-gray-700 mb-1'>
                                            Email
                                        </label>
                                        <input
                                            type='email'
                                            name='email'
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            required
                                            className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition'
                                            placeholder='john@example.com'
                                        />
                                    </div>
                                    <div>
                                        <label className='block text-sm font-medium text-gray-700 mb-1'>
                                            Phone Number
                                        </label>
                                        <input
                                            type='tel'
                                            name='phone'
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            required
                                            className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition'
                                            placeholder='+1 (555) 000-0000'
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Billing Address */}
                            <div className='bg-white rounded-lg shadow-sm p-6'>
                                <h2 className='text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2'>
                                    <span className='w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm'>2</span>
                                    Billing Address
                                </h2>

                                <div>
                                    <label className='block text-sm font-medium text-gray-700 mb-1'>
                                        Address
                                    </label>
                                    <input
                                        type='text'
                                        name='address'
                                        value={formData.address}
                                        onChange={handleInputChange}
                                        required
                                        className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition'
                                        placeholder='123 Main Street'
                                    />
                                </div>

                                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4'>
                                    <div>
                                        <label className='block text-sm font-medium text-gray-700 mb-1'>
                                            City
                                        </label>
                                        <input
                                            type='text'
                                            name='city'
                                            value={formData.city}
                                            onChange={handleInputChange}
                                            required
                                            className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition'
                                            placeholder='New York'
                                        />
                                    </div>
                                    <div>
                                        <label className='block text-sm font-medium text-gray-700 mb-1'>
                                            Zip Code
                                        </label>
                                        <input
                                            type='text'
                                            name='zipCode'
                                            value={formData.zipCode}
                                            onChange={handleInputChange}
                                            required
                                            className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition'
                                            placeholder='10001'
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Payment Method */}
                            <div className='bg-white rounded-lg shadow-sm p-6'>
                                <h2 className='text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2'>
                                    <span className='w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm'>3</span>
                                    Payment Method
                                </h2>

                                <div className='flex gap-4 mb-6'>
                                    {['card', 'bank', 'paypal'].map(method => (
                                        <label key={method} className='flex items-center gap-2 cursor-pointer'>
                                            <input
                                                type='radio'
                                                name='paymentMethod'
                                                value={method}
                                                checked={paymentMethod === method}
                                                onChange={(e) => setPaymentMethod(e.target.value)}
                                                className='w-4 h-4'
                                            />
                                            <span className='text-gray-700 capitalize'>{method === 'card' ? 'Credit Card' : method === 'bank' ? 'Bank Transfer' : 'PayPal'}</span>
                                        </label>
                                    ))}
                                </div>

                                {paymentMethod === 'card' && (
                                    <div className='space-y-4'>
                                        <div>
                                            <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                Card Number
                                            </label>
                                            <input
                                                type='text'
                                                name='cardNumber'
                                                value={formData.cardNumber}
                                                onChange={handleInputChange}
                                                required
                                                placeholder='1234 5678 9012 3456'
                                                maxLength='19'
                                                className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition'
                                            />
                                        </div>

                                        <div className='grid grid-cols-2 gap-4'>
                                            <div>
                                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                    Expiry Date
                                                </label>
                                                <input
                                                    type='text'
                                                    name='cardExpiry'
                                                    value={formData.cardExpiry}
                                                    onChange={handleInputChange}
                                                    required
                                                    placeholder='MM/YY'
                                                    maxLength='5'
                                                    className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition'
                                                />
                                            </div>
                                            <div>
                                                <label className='block text-sm font-medium text-gray-700 mb-1'>
                                                    CVC
                                                </label>
                                                <input
                                                    type='text'
                                                    name='cardCVC'
                                                    value={formData.cardCVC}
                                                    onChange={handleInputChange}
                                                    required
                                                    placeholder='123'
                                                    maxLength='3'
                                                    className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition'
                                                />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {paymentMethod === 'bank' && (
                                    <div className='p-4 bg-blue-50 rounded-lg text-sm text-gray-700'>
                                        <p className='font-medium mb-2'>Bank Transfer Details</p>
                                        <p>You will receive bank account details after confirming your booking.</p>
                                    </div>
                                )}

                                {paymentMethod === 'paypal' && (
                                    <div className='p-4 bg-blue-50 rounded-lg text-sm text-gray-700'>
                                        <p>You will be redirected to PayPal to complete the payment.</p>
                                    </div>
                                )}
                            </div>

                            {/* Terms & Conditions */}
                            <div className='bg-white rounded-lg shadow-sm p-6'>
                                <label className='flex items-start gap-3 cursor-pointer'>
                                    <input
                                        type='checkbox'
                                        name='termsAccepted'
                                        checked={formData.termsAccepted}
                                        onChange={handleInputChange}
                                        className='w-5 h-5 mt-0.5'
                                    />
                                    <span className='text-sm text-gray-700'>
                                        I agree to the terms and conditions and privacy policy. I understand the cancellation policy and rental agreement.
                                    </span>
                                </label>
                            </div>

                            {/* Submit Button */}
                            <button
                                type='submit'
                                disabled={loading}
                                className='w-full bg-primary hover:bg-primary-dull disabled:opacity-50 text-white font-semibold py-3 rounded-lg transition duration-200'
                            >
                                {loading ? 'Processing...' : 'Complete Booking'}
                            </button>
                        </form>
                    </div>

                    {/* Order Summary */}
                    <div className='lg:col-span-1'>
                        <div className='bg-white rounded-lg shadow-sm p-6 sticky top-8'>
                            <h3 className='text-lg font-semibold text-gray-900 mb-6'>Order Summary</h3>

                            {/* Car Details */}
                            <div className='mb-6 pb-6 border-b'>
                                <div className='rounded-lg overflow-hidden mb-4'>
                                    <img
                                        src={car.image}
                                        alt={car.brand}
                                        className='w-full h-40 object-cover'
                                    />
                                </div>
                                <h4 className='font-semibold text-gray-900'>
                                    {car.brand} {car.model}
                                </h4>
                                <p className='text-sm text-gray-600'>{car.category} • {car.year}</p>
                            </div>

                            {/* Dates */}
                            <div className='mb-6 pb-6 border-b space-y-3'>
                                <div>
                                    <p className='text-sm text-gray-600'>Pickup Date</p>
                                    <p className='font-medium text-gray-900'>{new Date(pickupDate).toLocaleDateString()}</p>
                                </div>
                                <div>
                                    <p className='text-sm text-gray-600'>Dropoff Date</p>
                                    <p className='font-medium text-gray-900'>{new Date(dropoffDate).toLocaleDateString()}</p>
                                </div>
                                <div>
                                    <p className='text-sm text-gray-600'>Total Days</p>
                                    <p className='font-medium text-gray-900'>{totalDays} days</p>
                                </div>
                            </div>

                            {/* Pricing */}
                            <div className='space-y-3 mb-6 pb-6 border-b'>
                                <div className='flex justify-between text-gray-700'>
                                    <span>{currency}{car.pricePerDay} × {totalDays} days</span>
                                    <span>{currency}{totalPrice.toFixed(2)}</span>
                                </div>
                                <div className='flex justify-between text-gray-700'>
                                    <span>Insurance</span>
                                    <span>{currency}0.00</span>
                                </div>
                                <div className='flex justify-between text-gray-700'>
                                    <span>Service Fee</span>
                                    <span>{currency}0.00</span>
                                </div>
                            </div>

                            {/* Total */}
                            <div className='flex justify-between items-center'>
                                <span className='text-lg font-semibold text-gray-900'>Total</span>
                                <span className='text-2xl font-bold text-primary'>
                                    {currency}{totalPrice.toFixed(2)}
                                </span>
                            </div>

                            {/* Info Box */}
                            <div className='mt-6 p-4 bg-blue-50 rounded-lg'>
                                <p className='text-xs text-gray-600'>
                                    <span className='font-semibold'>Note:</span> Please review all details before completing your booking.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Checkout
